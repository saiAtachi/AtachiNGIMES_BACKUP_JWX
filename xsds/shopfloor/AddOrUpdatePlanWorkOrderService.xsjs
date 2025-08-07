var PREVENTION = null;
var lotData = {};
var transactionArray = [];
var unitArray = [];
var runtimeArray = [];
var unitHistoryArray = [];
var consumptionArray = [];
var responseBody = "";
var schemaName = "";
var cdsName = "";
var OrderObject = null;
var OrderItemObject = null;
var RuntimeUnitObject = null;
var UnitHistoryObject = null;
var ConsumptionPlanObject = null;
var BomObject = null;
var ContextObject = null;
var BomItemObject = null;
var PartObject = null;
var TransObject = null;
var UnitObject = null;
var WorkflowDetailsObject = null;
var WorkflowObject = null;
var OperationObject = null;
var FactoryObject = null;
var EquipmentObject = null;
var ProductionLineObject = null;
var PlanObject = null;

function getNextKey(sequenceName) {
    try {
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
    } catch (exception) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Exception while getting sequence =" + sequenceName + "Exception is " + exception.message);
    }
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

function createConsumptionPlan(unit, orderItem, bom, part, plan) {
    var isConsumptionCreated = false;
    try {
        var planObject = PlanObject.$get({
            PlanOrderNumber: plan
        });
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
                unitJSON.PlannedQty = (bomItemObj.PlannedQty / 100) * lotData.Quantity;
                unitJSON.PlanCreationTime = new Date();
                consumptionArray[consumptionArray.length] = new ConsumptionPlanObject(unitJSON);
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

function createOrder(orderNumber, PlanOrder) {
    var order = null;
    try {
        if (orderNumber !== undefined && orderNumber !== null && orderNumber !== "") {
            var orderJSON = {};
            orderJSON.OrderNumber = orderNumber;
            orderJSON.Quantity = lotData.Quantity;
            orderJSON.PlannedCompletionDate = new Date();
            orderJSON.DeliveryDate = new Date();
            orderJSON.PlannedOrderNumber = PlanObject.$get({
                PlanOrderNumber: PlanOrder
            });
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
            orderItemJSON.Quantity = lotData.Quantity;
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
            unitArray[unitArray.length] = unit;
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
    oJSONTranData.EmployeeId = viewData.Approver;
    oJSONTranData.ProductionLine = viewData.ProductionLineName;
    oJSONTranData.EquipmentName = viewData.EquipmentName;
    oJSONTranData.TransactionName = transactionName;
    oJSONTranData.OperationName = context.OperationName;
    oJSONTranData.WorkFlowName = lotData.WorkflowName;
    var transObject = new TransObject(oJSONTranData);
    transactionArray[transactionArray.length] = transObject;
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
// creating entity objects.
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        //responseBody = responseBody + "schemaName>" + schemaName;
        //responseBody = responseBody + "cdsName>" + cdsName;
        PREVENTION = $.import(schemaName + ".xsds.shopfloor", "DeleteAndModifyPreventionForDesignerObjects");
        var WOApprovalHistory = XSDS.$importEntity(schemaName, cdsName + "WorkOrderApprovalHistory", {
            SequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::WOApprovalHistoryId\""
            }
        });
        var WOApprovalStatus = XSDS.$importEntity(schemaName, cdsName + "WorkOrderApprovalStatus", {
            SequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::WOApprovalStatusId\""
            }
        });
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
        PlanObject = XSDS.$importEntity(schemaName, cdsName + "PlanOrder", {}, {
            $schemaName: schemaName
        });
        var oJSONEntityData = viewData.JSONEntityData;
        switch (viewData.cmd) {
            case "CreateWOAH":
                oJSONEntityData.OrderNumber = oJSONEntityData.partType + getNextKey("WorkOrderSequence");
                oJSONEntityData.OrderRevision = 1;
                oJSONEntityData.CreationTime = new Date();
                oJSONEntityData.PlannedOrderNumber = PlanObject.$get({
                    PlanOrderNumber: oJSONEntityData.PlanOrder
                });
                var oEntity = new WOApprovalHistory(oJSONEntityData);
                var oEntityStaus = new WOApprovalStatus(oJSONEntityData);
                oEntityStaus.$save();
                oEntity.$save();
                //PlanObject.$get({PlanOrderNumber:oJSONEntityData.PlanOrder}).AvailableQuantity)
                var planOrderObj = PlanObject.$get({
                    PlanOrderNumber: oJSONEntityData.PlanOrder
                });
                if (isNaN(planOrderObj.AvailableQuantity)) planOrderObj.AvailableQuantity = 0;
                var updatedQty = 0;
                var avblObj = parseInt(planOrderObj.AvailableQuantity);
                var lotQtyObj = parseInt(oJSONEntityData.LotQuantity)
                if (avblObj >= lotQtyObj) updatedQty = avblObj - lotQtyObj;
                if (updatedQty != null && updatedQty > 0) {
                    planOrderObj.AvailableQuantity = updatedQty;
                    planOrderObj.Status = "Inprogress";
                } else if (updatedQty == 0) {
                    planOrderObj.AvailableQuantity = 0;
                    planOrderObj.Status = "Close";
                }
                planOrderObj.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(oEntity.OrderNumber));
                break;
            case "SubmitWOAH":
                var objectWOAH = WOApprovalStatus.$query().$where(WOApprovalStatus.OrderNumber.$eq(viewData.OrderNumber)).$order({
                    $by: WOApprovalStatus.SequenceId,
                    $desc: true
                }).$execute();
                responseBody = responseBody + JSON.stringify(objectWOAH);
                if (objectWOAH.length > 0 && objectWOAH[0] !== undefined) {
                    responseBody = responseBody + objectWOAH[0].SequenceId;
                    if (viewData.Approver !== undefined) {
                        var oEntity = WOApprovalStatus.$get({
                            SequenceId: objectWOAH[0].SequenceId
                        });
                        oEntity.Approver = viewData.Approver;
                        objectWOAH[0].Approver = viewData.Approver;
                        oEntity.Status = viewData.Status;
                        objectWOAH[0].Status = viewData.Status;
                        oEntity.ModifiedTime = new Date();
                        objectWOAH[0].ModifiedTime = new Date();
                        delete objectWOAH[0].SequenceId;
                        objectWOAH[0].PlannedOrderNumber = PlanObject.$get({
                            PlanOrderNumber: viewData.PlanOrder
                        });
                        var oEntityHistory = new WOApprovalHistory(objectWOAH[0]);
                        oEntityHistory.$save();
                        oEntity.$save();
                    } else {
                        var oEntity = WOApprovalStatus.$get({
                            SequenceId: objectWOAH[0].SequenceId
                        });
                        oEntity.Status = viewData.Status;
                        objectWOAH[0].Status = viewData.Status;
                        oEntity.ModifiedTime = new Date();
                        objectWOAH[0].ModifiedTime = new Date();
                        delete objectWOAH[0].SequenceId;
                        objectWOAH[0].PlannedOrderNumber = PlanObject.$get({
                            PlanOrderNumber: viewData.PlanOrder
                        });
                        var oEntityHistory = new WOApprovalHistory(objectWOAH[0]);
                        oEntityHistory.$save();
                        oEntity.$save();
                    }
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(oEntity.OrderNumber));
                }
                break;
            case "ApproveWOAH":
                XSDS.Transaction.$setAutoCommit(false);
                var objectWOAH = WOApprovalStatus.$query().$where(WOApprovalStatus.OrderNumber.$eq(viewData.OrderNumber)).$order({
                    $by: WOApprovalStatus.SequenceId,
                    $desc: true
                }).$execute();
                responseBody = responseBody + JSON.stringify(objectWOAH);
                if (objectWOAH.length > 0 && objectWOAH[0] !== undefined) {
                    var oEntity = WOApprovalStatus.$get({
                        SequenceId: objectWOAH[0].SequenceId
                    });
                    oEntity.Approver = viewData.Approver;
                    objectWOAH[0].Approver = viewData.Approver;
                    oEntity.Status = viewData.Status;
                    objectWOAH[0].Status = viewData.Status;
                    oEntity.ModifiedTime = new Date();
                    objectWOAH[0].ModifiedTime = new Date();
                    delete objectWOAH[0].SequenceId;
                    objectWOAH[0].PlannedOrderNumber = PlanObject.$get({
                        PlanOrderNumber: viewData.PlanOrder
                    });
                    var oEntityHistory = new WOApprovalHistory(objectWOAH[0]);
                    oEntityHistory.$save();
                    oEntity.$save();
                    var data = createLot(viewData, oEntity, viewData.PlanOrder);
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(data));
                }
                break;
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + ' [' + exception.message + ']';
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}

function createLot(data, approvedObject, planOrder) {
    try {
        responseBody = "";
        lotData.BomName = approvedObject.BomName;
        lotData.BomRevision = approvedObject.BomRevision;
        lotData.PartName = approvedObject.PartName;
        lotData.PartRevision = approvedObject.PartRevision;
        lotData.OrderNumber = data.OrderNumber;
        lotData.UnitNumber = "LOT" + getNextKey("LotNumber");
        lotData.ContextId = data.ContextId;
        lotData.WorkflowName = approvedObject.WorkflowName;
        lotData.Quantity = approvedObject.LotQuantity;
        var bomObject = BomObject.$get({
            BomName: lotData.BomName,
            BomRevision: parseInt(lotData.BomRevision)
        });
        var partObject = PartObject.$get({
            PartName: lotData.PartName,
            PartRevision: parseInt(lotData.PartRevision)
        });
        PREVENTION.preventDeleteAndModifyWithObject(bomObject);
        PREVENTION.preventDeleteAndModifyWithObject(partObject);
        PREVENTION.preventDeleteAndModify(WorkflowObject, {
            "WorkflowName": approvedObject.WorkflowName
        });
        var contextObject = ContextObject.$get({
            ContextId: lotData.ContextId
        });
        var orderObject = OrderObject.$find({
            OrderNumber: lotData.OrderNumber
        });
        responseBody = responseBody + "1";
        if (bomObject !== null && partObject !== null) {
            if (orderObject === null) {
                orderObject = createOrder(lotData.OrderNumber, planOrder);
            }
            responseBody = responseBody + "2";
            if (orderObject !== null) {
                var orderItem = createOrderItems(bomObject, partObject, orderObject, contextObject);
                if (orderItem !== null) {
                    var unit = UnitObject.$find({
                        UnitNumber: lotData.UnitNumber
                    });
                    responseBody = responseBody + "3";
                    if (unit !== null) {
                        XSDS.Transaction.$rollback();
                        $.response.status = $.net.http.OK;
                        $.response.setBody(JSON.stringify("Unit Already exist for " + unit.UnitNumber));
                    } else {
                        var newUnit = createUnit(partObject, orderItem, lotData.UnitNumber, contextObject);
                        if (newUnit !== null) {
                            responseBody = responseBody + "4";
                            var unitStatusJSON = {};
                            var unitHistoryJSON = {};
                            var firstOperation = getFirstOperation(lotData.WorkflowName);
                            unitStatusJSON.CurrentOperationName = firstOperation;
                            unitHistoryJSON.CurrentOperationName = firstOperation;
                            unitStatusJSON.CreationTime = new Date();
                            unitHistoryJSON.CreationTime = new Date();
                            unitStatusJSON.LastModifiedTime = new Date();
                            unitHistoryJSON.LastModifiedTime = new Date();
                            unitStatusJSON.ESignature = approvedObject.Approver;
                            unitHistoryJSON.ESignature = approvedObject.Approver;
                            unitStatusJSON.Status = 'UNIT_QUEUED';
                            unitHistoryJSON.Status = 'UNIT_QUEUED';
                            unitStatusJSON.SelfProcessingAllowed = 'TRUE';
                            unitHistoryJSON.SelfProcessingAllowed = 'TRUE';
                            unitStatusJSON.WorkFlowName = lotData.WorkflowName;
                            unitHistoryJSON.WorkFlowName = lotData.WorkflowName;
                            unitStatusJSON.QtyCreated = lotData.Quantity;
                            unitHistoryJSON.QtyCreated = lotData.Quantity;
                            unitStatusJSON.Transactions = logTransaction(contextObject, "UNIT_QUEUED");
                            unitStatusJSON.UnitKey = newUnit;
                            runtimeArray[runtimeArray.length] = new RuntimeUnitObject(unitStatusJSON);
                            unitHistoryJSON.Transactions = logTransaction(contextObject, "UNIT_QUEUED");
                            unitHistoryJSON.UnitKey = newUnit;
                            unitHistoryArray[unitHistoryArray.length] = new UnitHistoryObject(unitHistoryJSON);
                            responseBody = responseBody + "5";
                            if (viewData.Serialized) {
                                var unitCount = createSerializedUnits(firstOperation, lotData.UnitNumber, partObject, orderItem, contextObject, lotData.Quantity, lotData.WorkflowName, approvedObject, unitStatusJSON.Transactions, unitHistoryJSON.Transactions);
                            }
                            if (createConsumptionPlan(newUnit, orderItem, bomObject, partObject, planOrder)) {
                                TransObject.$saveAll(transactionArray);
                                UnitObject.$saveAll(unitArray);
                                UnitHistoryObject.$saveAll(unitHistoryArray);
                                RuntimeUnitObject.$saveAll(runtimeArray);
                                ConsumptionPlanObject.$saveAll(consumptionArray);
                                XSDS.Transaction.$commit();
                                responseBody = responseBody + "6";
                                return "Lot Created And Queued.Lot Number is " + newUnit.UnitNumber;
                            } else {
                                responseBody = responseBody + "7";
                                XSDS.Transaction.$rollback();
                                responseBody = "Consumption was not Created";
                                $.response.status = $.net.http.BAD_REQUEST;
                                $.response.setBody(responseBody);
                                return responseBody;
                            }
                        } else {
                            XSDS.Transaction.$rollback();
                            responseBody = "Unit is null";
                            $.response.status = $.net.http.BAD_REQUEST;
                            $.response.setBody(responseBody);
                            return responseBody;
                        }
                    }
                } else {
                    XSDS.Transaction.$rollback();
                    responseBody = "orderItem is null";
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody(responseBody);
                    return responseBody;
                }
            } else {
                XSDS.Transaction.$rollback();
                responseBody = "order is null";;
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
                return responseBody;
            }
        } else {
            XSDS.Transaction.$rollback();
            responseBody = "Bom or Part is null";
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody(responseBody);
            return responseBody;
        }
    } catch (exception) {
        XSDS.Transaction.$rollback();
        responseBody = responseBody + 'Exception while executing Input===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    } finally {}
    return responseBody;
}

function createSerializedUnits(firstOperation, unitNumber, partObject, orderItem, contextObject, lotQuantity, workflowName, approvedObject, unitStatusTransact, unitHistoryTransact) {
    var index = 1;
    var unit = null;;
    var dateValue = new Date();
    try {
        var transaction = logTransaction(contextObject, "UNIT_QUEUED");
        for (index = 1; index <= lotQuantity; index++) {
            var unitJSON = {};
            unitJSON.UnitNumber = unitNumber + "$" + index;
            unitJSON.PartKey = partObject;
            unitJSON.OrderItemObj = orderItem;
            unit = new UnitObject(unitJSON);
            unit.Transactions = transaction;
            unitArray[unitArray.length] = unit;
            if (unit !== null) {
                responseBody = responseBody + "4";
                var unitStatusJSON = {};
                var unitHistoryJSON = {};
                unitStatusJSON.CurrentOperationName = firstOperation;
                unitHistoryJSON.CurrentOperationName = firstOperation;
                unitStatusJSON.CreationTime = dateValue;
                unitHistoryJSON.CreationTime = dateValue;
                unitStatusJSON.LastModifiedTime = dateValue;
                unitHistoryJSON.LastModifiedTime = dateValue;
                unitStatusJSON.ESignature = approvedObject.Approver;
                unitHistoryJSON.ESignature = approvedObject.Approver;
                unitStatusJSON.Status = 'UNIT_QUEUED';
                unitHistoryJSON.Status = 'UNIT_QUEUED';
                unitStatusJSON.ProcessedAs = unitNumber;
                unitHistoryJSON.ProcessedAs = unitNumber;
                unitStatusJSON.SelfProcessingAllowed = 'FALSE';
                unitHistoryJSON.SelfProcessingAllowed = 'FALSE';
                unitStatusJSON.WorkFlowName = workflowName;
                unitHistoryJSON.WorkFlowName = workflowName;
                unitStatusJSON.QtyCreated = 1;
                unitHistoryJSON.QtyCreated = 1;
                unitStatusJSON.Transactions = unitStatusTransact;
                unitStatusJSON.UnitKey = unit;
                runtimeArray[runtimeArray.length] = new RuntimeUnitObject(unitStatusJSON);
                unitHistoryJSON.UnitKey = unit;
                unitHistoryArray[unitHistoryArray.length] = new UnitHistoryObject(unitHistoryJSON);
            }
        }
    } catch (exception) {
        //throw exception;
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    } finally {}
    return index;
}