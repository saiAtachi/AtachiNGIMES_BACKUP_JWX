var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var PREVENTION = "";
var OrderObject = "";
var OrderItemObject = "";
var RuntimeUnitObject = "";
var UnitHistoryObject = "";
var ConsumptionPlanObject = "";
var BomObject = "";
var ContextObject = "";
var BomItemObject = "";
var PartObject = "";
var TransObject = "";
var UnitObject = "";
var WorkflowDetailsObject = "";
var WorkflowObject = "";
var OperationObject = "";
var FactoryObject = "";
var EquipmentObject = "";
var ProductionLineObject = "";
var WOApprovalHistory = "";
var WOApprovalStatus = "";
var schemaName = "";
var cdsName = "";

function getNextKey(sequenceName) {
    var conn = $.db.getConnection();
    conn.prepareStatement("SET SCHEMA \"" + schemaName + "\"").execute();
    var pstmt = null;
    pstmt = conn.prepareStatement('SELECT \"' + schemaName + '\".\"' + schemaName + '.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
    var keyValue = '';
    var rs = null;
    if (pstmt != null) {
        rs = pstmt.executeQuery();
        if (rs.next()) {
            keyValue = rs.getInteger(1);
        }
    } else {
        keyValue = 0;
    }
    rs.close();
    pstmt.close();
    return keyValue;
}

function resetSequence(sequenceName) {
    try {
        var conn = $.db.getConnection();
        conn.prepareStatement("SET SCHEMA \"" + schemaName + "\"").execute();
        var pstmt = null;
        pstmt = conn.prepareStatement('ALTER SEQUENCE \"' + schemaName + '\".\"' + schemaName + '.sequence::' + sequenceName + '\"RESTART WITH 100001');
        if (pstmt != null) {
            pstmt.execute();
        }
        pstmt.close();
    } catch (exception) {
        responseBody = responseBody + 'Exception while Resetting Sequence===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
}

function createConsumptionPlan(unit, orderItem, bom, part) {
    var isConsumptionCreated = false;
    try {
        var bomItemsArray = BomItemObject.$query().$where(BomItemObject.BomKey.BomName.$eq(bom.BomName).$and(BomItemObject.BomKey.BomRevision.$eq(bom.BomRevision))).$execute();
        if (bomItemsArray.length > 0) {
            for (var biItemIndex = 0; biItemIndex < bomItemsArray.length; biItemIndex++) {
                var bomItemObj = BomItemObject.$get({
                    BomItemName: bomItemsArray[biItemIndex].BomItemName
                });
                var unitJSON = {};
                unitJSON.UnitKey = unit;
                unitJSON.OrderItemKey = orderItem;
                unitJSON.PartKey = bomItemObj.PartKey;
                unitJSON.BomItemKey = bomItemObj;
                unitJSON.PlannedQty = bomItemObj.PlannedQty;
                unitJSON.PlanCreationTime = new Date();
                var consumptionPlan = null;
                consumptionPlan = new ConsumptionPlanObject(unitJSON);
                consumptionPlan.$save();
                isConsumptionCreated = true;
            }
        } else {
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Bom Items not avaliable for the configured Bom - " + bom.BomName));
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception while creating ConsumptionPlan===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return isConsumptionCreated;
}

function createOrder(orderNumber) {
    var order = null;
    try {
        if (orderNumber !== undefined && orderNumber !== null && orderNumber !== "") {
            var orderJSON = {};
            orderJSON.OrderNumber = orderNumber;
            orderJSON.Quantity = 50;
            orderJSON.PlannedCompletionDate = new Date();
            orderJSON.DeliveryDate = new Date();
            order = new OrderObject(orderJSON);
            order.$save();
            resetSequence("OrderNumberSequence");
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception while Creating Order===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return order;
}

function createOrderItems(bomObject, partObject, orderObject, context) {
    var orderItem = null;
    var orderNumberSequence = getNextKey("OrderNumberSequence");
    try {
        if (OrderItemObject !== undefined && OrderItemObject !== null) {
            var orderItemJSON = {};
            orderItemJSON.OrderItemNumber = orderObject.OrderNumber + orderNumberSequence;
            orderItemJSON.Description = orderObject.OrderNumber + orderNumberSequence;
            orderItemJSON.PartKey = partObject;
            orderItemJSON.BomKey = bomObject;
            orderItemJSON.OrderKey = orderObject;
            orderItemJSON.FactoryName = context.FactoryName;
            orderItemJSON.Quantity = 50;
            orderItem = new OrderItemObject(orderItemJSON);
            orderItem.$save();
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject1);
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception while Creating Order Item===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return orderItem;
}

function createUnit(partObject, orderItem, unitNumber, context) {
    var unit = null;
    try {
        if (unitNumber !== undefined && unitNumber !== null && unitNumber !== "") {
            var unitJSON = {};
            unitJSON.UnitNumber = unitNumber;
            unitJSON.PartKey = partObject;
            unitJSON.OrderItemObj = orderItem;
            unit = new UnitObject(unitJSON);
            unit.Transactions = logTransaction(contextObject, "UNIT_QUEUED");
            unit.$save();
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject1);
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception while Creating Unit===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    return unit;
}

function logTransaction(context, transactionName) {
    var oJSONTranData = {};
    oJSONTranData.FactoryName = context.FactoryName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.EmployeeId = context.EmployeeName;
    oJSONTranData.ProductionLine = context.ProductionLineName;
    oJSONTranData.EquipmentName = context.EquipmentName;
    oJSONTranData.TransactionName = transactionName;
    oJSONTranData.OperationName = context.OperationName;
    oJSONTranData.WorkFlowName = context.WorkFlowName;
    var transObject = new TransObject(oJSONTranData);
    transObject.$save();
    PREVENTION.preventDeleteAndModify(OperationObject, {
        "OperationName": context.OperationName
    });
    PREVENTION.preventDeleteAndModify(FactoryObject, {
        "FactoryName": context.FactoryName
    });
    PREVENTION.preventDeleteAndModify(EquipmentObject, {
        "EquipmentName": context.EquipmentName
    });
    PREVENTION.preventDeleteAndModify(ProductionLineObject, {
        "ProductionLineName": context.ProductionLineName
    });
    return transObject;
}

function getFirstOperation(workFlowNameValue) {
    try {
        var oWorkflowDetails = WorkflowDetailsObject.$find({
            WorkflowName: workFlowNameValue,
            SourceOperationName: "Start",
            SourceConnectType: "RightMiddle"
        });
        if (oWorkflowDetails !== null) {
            return oWorkflowDetails.TargetOperationName;
        }
    } catch (exception) {
        throw exception.message;
    }
}
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        //************************************************************************************
        PREVENTION = $.import(schemaName + ".xsds.shopfloor", "DeleteAndModifyPreventionForDesignerObjects");
        OrderObject = XSDS.$importEntity(schemaName, cdsName + "Orders", {
            OrderKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::OrderKeyId\""
            }
        });
        OrderItemObject = XSDS.$importEntity(schemaName, cdsName + "OrderItem", {
            OrderItemKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::OrderItemKeyId\""
            }
        });
        RuntimeUnitObject = XSDS.$importEntity(schemaName, cdsName + "RuntimeUnitStatus", {
            UnitStatusKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitStatusId\""
            }
        });
        UnitHistoryObject = XSDS.$importEntity(schemaName, cdsName + "UnitHistory", {
            UnitHistoryKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitHistoryId\""
            }
        });
        ConsumptionPlanObject = XSDS.$importEntity(schemaName, cdsName + "ConsumptionPlan", {
            ConsumptionPlanName: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ConsumptionPlanId\""
            }
        });
        BomObject = XSDS.$importEntity(schemaName, cdsName + "Bom");
        ContextObject = XSDS.$importEntity(schemaName, cdsName + "Context");
        BomItemObject = XSDS.$importEntity(schemaName, cdsName + "BomItem");
        PartObject = XSDS.$importEntity(schemaName, cdsName + "Part");
        TransObject = XSDS.$importEntity(schemaName, cdsName + "Transaction", {
            TransactionId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::TransactionId\""
            }
        });
        UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {
            UnitKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitId\""
            }
        });
        WorkflowDetailsObject = XSDS.$importEntity(schemaName, cdsName + "WorkflowDetails", {}, {
            $schemaName: schemaName
        });
        WorkflowObject = XSDS.$importEntity(schemaName, cdsName + "Workflow", {}, {
            $schemaName: schemaName
        });
        OperationObject = XSDS.$importEntity(schemaName, cdsName + "Operation", {}, {
            $schemaName: schemaName
        });
        FactoryObject = XSDS.$importEntity(schemaName, cdsName + "Factory", {}, {
            $schemaName: schemaName
        });
        EquipmentObject = XSDS.$importEntity(schemaName, cdsName + "Equipment", {}, {
            $schemaName: schemaName
        });
        ProductionLineObject = XSDS.$importEntity(schemaName, cdsName + "ProductionLine", {}, {
            $schemaName: schemaName
        });
        WOApprovalHistory = XSDS.$importEntity(schemaName, cdsName + "WorkOrderApprovalHistory", {
            SequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::WOApprovalHistoryId\""
            }
        });
        WOApprovalStatus = XSDS.$importEntity(schemaName, cdsName + "WorkOrderApprovalStatus", {
            SequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::WOApprovalStatusId\""
            }
        });
        //************************************************************************************
        XSDS.Transaction.$setAutoCommit(false);
        var bomObject = BomObject.$get({
            BomName: viewData.BomName,
            BomRevision: viewData.BomRevision
        });
        var partObject = PartObject.$get({
            PartName: viewData.PartName,
            PartRevision: viewData.PartRevision
        });
        var contextObject = ContextObject.$get({
            ContextId: viewData.ContextId
        });
        var orderObject = OrderObject.$find({
            OrderNumber: viewData.OrderNumber
        });
        PREVENTION.preventDeleteAndModifyWithObject(bomObject);
        PREVENTION.preventDeleteAndModifyWithObject(partObject);
        PREVENTION.preventDeleteAndModify(WorkflowObject, {
            "WorkflowName": viewData.WorkflowName
        })
        var unitNumber = getNextKey("BatchNumberSequence");
        var strUnitNumber = unitNumber.toString();
        var strLen = strUnitNumber.length;
        if (strLen == 1) strUnitNumber = "00" + strUnitNumber;
        else if (strLen == 2) strUnitNumber = "0" + strUnitNumber;
        if (bomObject !== null && partObject !== null) {
            if (orderObject === null) {
                orderObject = createOrder(viewData.OrderNumber);
            }
            if (orderObject !== null) {
                var orderItem = createOrderItems(bomObject, partObject, orderObject, contextObject);
                if (orderItem !== null) {
                    var unit = UnitObject.$find({
                        UnitNumber: viewData.Prefix + strUnitNumber
                    });
                    if (unit !== null) {
                        XSDS.Transaction.$rollback();
                        $.response.status = $.net.http.OK;
                        $.response.setBody(JSON.stringify("Unit Already exist for " + unit.UnitNumber));
                    } else {
                        var newUnit = createUnit(partObject, orderItem, viewData.Prefix + strUnitNumber, contextObject);
                        if (newUnit !== null) {
                            var unitStatusJSON = {};
                            var unitHistoryJSON = {};
                            var firstOperation = getFirstOperation(viewData.WorkflowName);
                            unitStatusJSON.CurrentOperationName = firstOperation;
                            unitHistoryJSON.CurrentOperationName = firstOperation;
                            unitStatusJSON.CreationTime = new Date();
                            unitHistoryJSON.CreationTime = new Date();
                            unitStatusJSON.LastModifiedTime = new Date();
                            unitHistoryJSON.LastModifiedTime = new Date();
                            unitStatusJSON.ESignature = "";
                            unitHistoryJSON.ESignature = "";
                            unitStatusJSON.Status = 'UNIT_QUEUED';
                            unitHistoryJSON.Status = 'UNIT_QUEUED';
                            unitStatusJSON.SelfProcessingAllowed = 'TRUE';
                            unitHistoryJSON.SelfProcessingAllowed = 'TRUE';
                            unitStatusJSON.WorkFlowName = viewData.WorkflowName;
                            unitHistoryJSON.WorkFlowName = viewData.WorkflowName;
                            unitStatusJSON.QtyCreated = 1;
                            unitHistoryJSON.QtyCreated = 1;
                            var unitStatusObj = new RuntimeUnitObject(unitStatusJSON);
                            unitStatusObj.Transactions = logTransaction(contextObject, "UNIT_QUEUED");
                            unitStatusObj.UnitKey = newUnit;
                            unitStatusObj.$save();
                            var unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                            unitHistoryObj.Transactions = logTransaction(contextObject, "UNIT_QUEUED");
                            unitHistoryObj.UnitKey = newUnit;
                            unitHistoryObj.$save();
                            //-----------------------------------------------------
                            var oJSONEntityData = {}
                            oJSONEntityData.OrderNumber = viewData.OrderNumber;
                            oJSONEntityData.OrderRevision = 1;
                            oJSONEntityData.PartName = partObject.PartName;
                            oJSONEntityData.PartRevision = partObject.PartRevision.toString();
                            oJSONEntityData.BomName = bomObject.BomName;
                            oJSONEntityData.BomRevision = bomObject.BomRevision.toString();
                            oJSONEntityData.CreationTime = new Date();
                            oJSONEntityData.ModifiedTime = new Date();
                            oJSONEntityData.LotQuantity = 1;
                            oJSONEntityData.CurrentOperationName = firstOperation;
                            oJSONEntityData.WorkflowName = viewData.WorkflowName;
                            oJSONEntityData.Originator = viewData.Originator;
                            //oJSONEntityData.Approver =contextObject.;
                            oJSONEntityData.SpecificationName = partObject.SpecificationName.SpecificationName;
                            oJSONEntityData.ProductionLineName = contextObject.ProductionLine;
                            oJSONEntityData.Status = 'APPROVED';
                            var oEntity = new WOApprovalHistory(oJSONEntityData);
                            var oEntityStaus = new WOApprovalStatus(oJSONEntityData);
                            oEntityStaus.$save();
                            oEntity.$save();
                            if (createConsumptionPlan(newUnit, orderItem, bomObject, partObject)) {
                                XSDS.Transaction.$commit();
                                $.response.status = $.net.http.OK;
                                $.response.setBody(JSON.stringify(newUnit.UnitNumber));
                            } else {
                                XSDS.Transaction.$rollback();
                                $.response.status = $.net.http.OK;
                                $.response.setBody(JSON.stringify("BomItemNotAvailable"));
                            }
                        }
                    }
                } else {
                    XSDS.Transaction.$rollback();
                }
            } else {
                XSDS.Transaction.$rollback();
            }
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    XSDS.Transaction.$rollback();
    responseBody = responseBody + 'Exception while executing Input===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}