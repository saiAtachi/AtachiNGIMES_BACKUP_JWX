var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var schemaName 						= "";
var cdsName 						= "";
var LotsContentObject 				= "";
var UnitObject		  				= "";
var RuntimeUnitObject 				= "";  
var UnitHistoryObject   			= "";
var ConsumptionPlanObject 			= "";
var BomObject						= "";
var ContextObject					= "";
var BomItemObject					= "";
var PartObject						= "";
var OrderItemObject					= "";			
var TransObject						= "";
var WorkflowDetailsObject			= "";
var ConfigurationValuesObject 		= "";
var LotSerializationHistoryObject 	= "";
var LotSerializationStatusObject	= "";


var runtimeArray = [];
var lotSerializeArray = [];
var lotSerializeStatusArray = [];
var unitHistoryArray = [];
var transArray = [];
var lotcontentArray = [];
try {
    XSDS.Transaction.$setAutoCommit(false);
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName 			= viewData.schemaName;
        var cdsName 			= viewData.cdsName;
        
        LotsContentObject = XSDS.$importEntity(schemaName, cdsName+"LotContents", {}, {
            $schemaName: schemaName
        });
        UnitObject = XSDS.$importEntity(schemaName, cdsName+"Unit", {
            UnitKey: {
                $key: "\""+schemaName+"\".\""+cdsName+".sequence::UnitId\""
            }
        });
        RuntimeUnitObject = XSDS.$importEntity(schemaName, cdsName+"RuntimeUnitStatus", {
            UnitStatusKey: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::UnitStatusId\""
            }
        });
        UnitHistoryObject = XSDS.$importEntity(schemaName, cdsName+"UnitHistory", {
            UnitHistoryKey: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::UnitHistoryId\""
            }
        });
        ConsumptionPlanObject = XSDS.$importEntity(schemaName, cdsName+"ConsumptionPlan", {
            ConsumptionPlanName: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::ConsumptionPlanId\""
            }
        });
        BomObject = XSDS.$importEntity(schemaName, cdsName+"Bom");
        ContextObject = XSDS.$importEntity(schemaName, cdsName+"Context");
        BomItemObject = XSDS.$importEntity(schemaName, cdsName+"BomItem");
        PartObject = XSDS.$importEntity(schemaName, cdsName+"Part");
        OrderItemObject = XSDS.$importEntity(schemaName, cdsName+"OrderItem");
        TransObject = XSDS.$importEntity(schemaName, cdsName+"Transaction", {
            TransactionId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::TransactionId\""
            }
        });
        WorkflowDetailsObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowDetails", {}, {
            $schemaName: schemaName
        });
        ConfigurationValuesObject = XSDS.$importEntity(schemaName, cdsName+"ConfigurationValues", {}, {
            $schemaName: schemaName
        });
        LotSerializationHistoryObject = XSDS.$importEntity(schemaName, cdsName+"LotSerializationHistory", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::SeializationLotsequence\""
            }
        });
        LotSerializationStatusObject = XSDS.$importEntity(schemaName, cdsName+"LotSerializationStatus", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::SeializationLotsequencestatus\""
            }
        });
        
        var oJSONEntityData = viewData.JSONEntityData;
        var equalSplit = oJSONEntityData.equalSplit;
        var childQty = oJSONEntityData.childQty;
        var OperationName = oJSONEntityData.OperationName;
        var unitKey = oJSONEntityData.UnitKey;
        var unitNumber = oJSONEntityData.UnitNumber;
        var plannedQty = oJSONEntityData.PlannedQty;
        var splitLevel = oJSONEntityData.SplitLevel;
        var workFlowNameValue = null;
        var contextId = oJSONEntityData.ContextId;
        var Lotflag = oJSONEntityData.Lotflag;
        var UnitNumberList = oJSONEntityData.UnitList;
        var unitNumberLot = null;
        if (Lotflag == true) {
            var createlotContents = {};
            var j = null;
            if (getOperationAvailable(OperationName)) {
                childQty = oJSONEntityData.childQty;
                var runtimeObjectParent = RuntimeUnitObject.$find({
                    CurrentOperationName: OperationName,
                    UnitKey: {
                        UnitNumber: unitNumber
                    },
                    Status: "UNIT_STARTED"
                });
                if (runtimeObjectParent != null && runtimeObjectParent != undefined) {
                    if (LotsContentObject != null && LotsContentObject != undefined) {
                        var contextObject = ContextObject.$get({
                            ContextId: contextId
                        });
                        var unitParentHistoryObj = UnitHistoryObject.$find({
                            UnitKey: {
                                UnitNumber: unitNumber
                            },
                            Status: "UNIT_STARTED",
                            CurrentOperationName: OperationName
                        });
                        workFlowNameValue = unitParentHistoryObj.WorkFlowName;
                        var Trans = logTransaction(contextObject, "LOT_SPLIT", workFlowNameValue);
                        if (equalSplit == true) {
                            var unitobj = UnitObject.$get({
                                UnitKey: unitKey
                            });
                            var indexvalue = 0;
                            var lotChildQty = UnitNumberList.length / parseInt(childQty);
                            for (var i = 0; i < parseInt(childQty); i++) {
                                if (parseInt(splitLevel) == 1) j = getNextKey("Lotsequence");
                                else if (parseInt(splitLevel) == 2) j = getNextKey("Lotsequence1");
                                else if (parseInt(splitLevel) == 3) j = getNextKey("Lotsequence2");
                                var ancestor = unitNumber.split("_");
                                createlotContents.ChildLotNumber = unitNumber + "_" + j;
                                createlotContents.UnitKey = CreateUnitsforLots(unitobj, contextObject, unitNumber + "_" + j, OperationName, parseFloat(lotChildQty), workFlowNameValue);
                                createlotContents.ChildSequence = j;
                                createlotContents.SplitLevel = parseInt(splitLevel);;
                                createlotContents.MergedWithParent = "FALSE";
                                var lotcontent = LotsContentObject.$find({
                                    UnitKey: {
                                        UnitNumber: unitNumber
                                    },
                                    MergedWithParent: 'FALSE'
                                });
                                if (lotcontent != undefined && lotcontent != null) {
                                    lotcontent.LotQuantity = parseFloat(lotcontent.LotQuantity) - parseFloat(lotChildQty);
                                    lotcontentArray[lotcontentArray.length] = lotcontent;
                                    createlotContents.LotQuantity = parseFloat(lotChildQty);
                                } else createlotContents.LotQuantity = parseFloat(lotChildQty);
                                if (ancestor.length > 1) createlotContents.Ancestor = ancestor[0];
                                else createlotContents.Ancestor = unitNumber;
                                createlotContents.SplitAtOperation = OperationName;
                                createlotContents.MergedAtOperation = ""; //getNextOperation(workFlowNameValue,OperationName);
                                createlotContents.EqualSplit = "FALSE";
                                createlotContents.Transactions = Trans;
                                lotcontentArray[lotcontentArray.length] = new LotsContentObject(createlotContents);;
                                unitParentHistoryObj.QtyStarted = parseFloat(unitParentHistoryObj.QtyStarted) - parseFloat(lotChildQty);
                                unitParentHistoryObj.ChangeReason = 'LOT SPLITTED SUCCESSFULLY';
                                unitHistoryArray[unitHistoryArray.length] = unitParentHistoryObj;
                                runtimeObjectParent.ChangeReason = 'LOT SPLITTED SUCCESSFULLY';
                                runtimeObjectParent.QtyStarted = parseFloat(runtimeObjectParent.QtyStarted) - parseFloat(lotChildQty);
                                runtimeArray[runtimeArray.length] = runtimeObjectParent;
                                var remainingChildQty = parseInt(lotChildQty) + indexvalue;
                                for (var index = indexvalue; index < remainingChildQty; index++) {
                                    unitNumberLot = UnitNumberList[index];
                                    var unitObjLot = UnitObject.$find({
                                        UnitNumber: unitNumberLot
                                    });
                                    var unitobj = UnitObject.$get({
                                        UnitKey: unitObjLot.UnitKey
                                    });
                                    if (LotSerializationHistoryObject != null && LotSerializationHistoryObject != undefined) {
                                        var lotSerialHistory = {};
                                        lotSerialHistory.UnitKey = unitobj;
                                        lotSerialHistory.LotNumber = unitNumber + "_" + j;
                                        lotSerialHistory.CreationTime = new Date();
                                        lotSerialHistory.Stage = "Lot Split";
                                        lotSerializeArray[lotSerializeArray.length] = new LotSerializationHistoryObject(lotSerialHistory);
                                       
                                    }
                                    if (LotSerializationStatusObject != null && LotSerializationStatusObject != undefined) {
                                        var lotSerialStatus = {};
                                        lotSerialStatus.UnitKey = unitobj;
                                        lotSerialStatus.Ancient = unitNumber;
                                        lotSerialStatus.LotNumber = unitNumber + "_" + j;
                                        lotSerialStatus.CreationTime = new Date();
                                        lotSerialStatus.Status = "Lot Split";
                                        lotSerializeStatusArray[lotSerializeStatusArray.length] = new LotSerializationStatusObject(lotSerialStatus);
                                       
                                    }
                                }
                                indexvalue = indexvalue + parseInt(lotChildQty);
                                $.response.status = $.net.http.OK;
                                $.response.setBody(JSON.stringify("Lots Successfully Split and Unit was Created"));
                            }
                        } else {
                            var unitobj = UnitObject.$get({
                                UnitKey: unitKey
                            });
                            if (parseInt(splitLevel) == 1) j = getNextKey("Lotsequence");
                            else if (parseInt(splitLevel) == 2) j = getNextKey("Lotsequence1");
                            else if (parseInt(splitLevel) == 3) j = getNextKey("Lotsequence2");
                            var ancestor = unitNumber.split("_");
                            createlotContents.ChildLotNumber = unitNumber + "_" + j;
                            createlotContents.UnitKey = CreateUnitsforLots(unitobj, contextObject, unitNumber + "_" + j, OperationName, parseFloat(childQty), workFlowNameValue);
                            createlotContents.ChildSequence = j;
                            createlotContents.SplitLevel = parseInt(splitLevel);;
                            createlotContents.MergedWithParent = "FALSE";
                            var lotcontent = LotsContentObject.$find({
                                UnitKey: {
                                    UnitNumber: unitNumber
                                },
                                MergedWithParent: 'FALSE'
                            });
                            if (lotcontent != undefined && lotcontent != null) {
                                lotcontent.LotQuantity = parseFloat(lotcontent.LotQuantity) - parseFloat(childQty);
                                lotcontentArray[lotcontentArray.length] = lotcontent;
                                
                                createlotContents.LotQuantity = parseFloat(childQty);
                            } else createlotContents.LotQuantity = parseFloat(childQty);
                            if (ancestor.length > 1) createlotContents.Ancestor = ancestor[0];
                            else createlotContents.Ancestor = unitNumber;
                            createlotContents.SplitAtOperation = OperationName;
                            createlotContents.MergedAtOperation = ""; //getNextOperation(workFlowNameValue,OperationName);
                            createlotContents.EqualSplit = "FALSE";
                            createlotContents.Transactions = logTransaction(contextObject, "LOT_SPLIT", workFlowNameValue);
                            lotcontentArray[lotcontentArray.length] = new LotsContentObject(createlotContents);;
                          
                            unitParentHistoryObj.QtyStarted = parseFloat(unitParentHistoryObj.QtyStarted) - parseFloat(childQty);
                            unitParentHistoryObj.ChangeReason = 'LOT SPLITTED SUCCESSFULLY';
                            unitHistoryArray[unitHistoryArray.length] = unitParentHistoryObj;
                            runtimeObjectParent.ChangeReason = 'LOT SPLITTED SUCCESSFULLY';
                            runtimeObjectParent.QtyStarted = parseFloat(runtimeObjectParent.QtyStarted) - parseFloat(childQty);
                            runtimeArray[runtimeArray.length] = runtimeObjectParent;
                            for (var index = 0; index < UnitNumberList.length; index++) {
                                unitNumberLot = UnitNumberList[index];
                                var unitObjLot = UnitObject.$find({
                                    UnitNumber: unitNumberLot
                                });
                                var unitobj = UnitObject.$get({
                                    UnitKey: unitObjLot.UnitKey
                                });
                                if (LotSerializationHistoryObject != null && LotSerializationHistoryObject != undefined) {
                                    var lotSerialHistory = {};
                                    lotSerialHistory.UnitKey = unitobj;
                                    lotSerialHistory.LotNumber = unitNumber + "_" + j;
                                    lotSerialHistory.CreationTime = new Date();
                                    lotSerialHistory.Stage = "Lot Split";
                                    lotSerializeArray[lotSerializeArray.length] = new LotSerializationHistoryObject(lotSerialHistory);
                                }
                                if (LotSerializationStatusObject != null && LotSerializationStatusObject != undefined) {
                                    var lotSerialStatus = {};
                                    lotSerialStatus.UnitKey = unitobj;
                                    lotSerialStatus.Ancient = unitNumber;
                                    lotSerialStatus.LotNumber = unitNumber + "_" + j;
                                    lotSerialStatus.CreationTime = new Date();
                                    lotSerialStatus.Status = "Lot Split";
                                    lotSerializeStatusArray[lotSerializeStatusArray.length] = new LotSerializationStatusObject(lotSerialStatus);
                                }
                            }
                            $.response.status = $.net.http.OK;
                            $.response.setBody(JSON.stringify("Lots Successfully Split and Unit was Created"));
                        }
                        LotsContentObject.$saveAll(lotcontentArray);
                        RuntimeUnitObject.$saveAll(runtimeArray);
                        UnitHistoryObject.$saveAll(unitHistoryArray);
                        LotSerializationHistoryObject.$saveAll(lotSerializeArray);
                        LotSerializationStatusObject.$saveAll(lotSerializeStatusArray);
                        XSDS.Transaction.$commit();
                    } else {
                        $.response.status = $.net.http.BAD_REQUEST;
                        $.response.setBody("JSON Input  " + responseBody);
                    }
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("Lot Not Yet Started On " + operationName);
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Split is Not Allowed on this Operation:" + OperationName + ",Please Check in Configuration");
            }
        } else {
            var createlotContents = {};
            var j = null;
            if (getOperationAvailable(OperationName)) {
                var runtimeObjectParent = RuntimeUnitObject.$find({
                    CurrentOperationName: OperationName,
                    UnitKey: {
                        UnitNumber: unitNumber
                    },
                    Status: "UNIT_STARTED"
                });
                if (runtimeObjectParent != null && runtimeObjectParent != undefined) {
                    if (LotsContentObject != null && LotsContentObject != undefined) {
                        var unitobj = UnitObject.$get({
                            UnitKey: unitKey
                        });
                        var contextObject = ContextObject.$get({
                            ContextId: contextId
                        });
                        var unitParentHistoryObj = UnitHistoryObject.$find({
                            UnitKey: {
                                UnitNumber: unitNumber
                            },
                            Status: "UNIT_STARTED",
                            CurrentOperationName: OperationName
                        });
                        workFlowNameValue = unitParentHistoryObj.WorkFlowName;
                        if (equalSplit == true) {
                            var lotQuantity = parseFloat(plannedQty) / parseFloat(childQty);
                            for (var i = 0; i < parseInt(childQty); i++) {
                                if (parseInt(splitLevel) == 1) j = getNextKey("Lotsequence");
                                else if (parseInt(splitLevel) == 2) j = getNextKey("Lotsequence1");
                                else if (parseInt(splitLevel) == 3) j = getNextKey("Lotsequence2");
                                var ancestor = unitNumber.split("_");
                                createlotContents.ChildLotNumber = unitNumber + "_" + j;
                                createlotContents.UnitKey = CreateUnitsforLots(unitobj, contextObject, unitNumber + "_" + j, OperationName, lotQuantity, workFlowNameValue);
                                createlotContents.ChildSequence = j;
                                createlotContents.SplitLevel = parseInt(splitLevel);
                                createlotContents.MergedWithParent = "FALSE";
                                createlotContents.LotQuantity = parseFloat(lotQuantity);
                                createlotContents.Ancestor = ancestor[0];
                                createlotContents.SplitAtOperation = OperationName;
                                createlotContents.MergedAtOperation = ""; //getNextOperation(workFlowNameValue,OperationName);
                                createlotContents.EqualSplit = "TRUE";
                                createlotContents.Transactions = logTransaction(contextObject, "LOT_SPLIT", workFlowNameValue);
                                var consumedObject = new LotsContentObject(createlotContents);
                                consumedObject.$save();
                                unitParentHistoryObj.QtyStarted = 0;
                                unitParentHistoryObj.ChangeReason = 'LOT SPLITTED SUCCESSFULLY';
                                unitParentHistoryObj.$save();
                                runtimeObjectParent.ChangeReason = 'LOT SPLITTED SUCCESSFULLY';
                                runtimeObjectParent.QtyStarted = 0;
                                runtimeObjectParent.$save();
                                $.response.status = $.net.http.OK;
                                $.response.setBody(JSON.stringify("Lots Successfully Split and Unit was Created"));
                            }
                        } else {
                            if (parseInt(splitLevel) == 1) j = getNextKey("Lotsequence");
                            else if (parseInt(splitLevel) == 2) j = getNextKey("Lotsequence1");
                            else if (parseInt(splitLevel) == 3) j = getNextKey("Lotsequence2");
                            var ancestor = unitNumber.split("_");
                            createlotContents.ChildLotNumber = unitNumber + "_" + j;
                            createlotContents.UnitKey = CreateUnitsforLots(unitobj, contextObject, unitNumber + "_" + j, OperationName, parseFloat(childQty), workFlowNameValue);
                            createlotContents.ChildSequence = j;
                            createlotContents.SplitLevel = parseInt(splitLevel);;
                            createlotContents.MergedWithParent = "FALSE";
                            var lotcontent = LotsContentObject.$find({
                                UnitKey: {
                                    UnitNumber: unitNumber
                                },
                                MergedWithParent: 'FALSE'
                            });
                            if (lotcontent != undefined && lotcontent != null) {
                                lotcontent.LotQuantity = parseFloat(lotcontent.LotQuantity) - parseFloat(childQty);
                                lotcontent.$save();
                                createlotContents.LotQuantity = parseFloat(childQty);
                            } else createlotContents.LotQuantity = parseFloat(childQty);
                            createlotContents.Ancestor = ancestor[0];
                            createlotContents.SplitAtOperation = OperationName;
                            createlotContents.MergedAtOperation = ""; //getNextOperation(workFlowNameValue,OperationName);
                            createlotContents.EqualSplit = "FALSE";
                            createlotContents.Transactions = logTransaction(contextObject, "LOT_SPLIT", workFlowNameValue);
                            var consumedObject = new LotsContentObject(createlotContents);
                            consumedObject.$save();
                            unitParentHistoryObj.QtyStarted = parseFloat(unitParentHistoryObj.QtyStarted) - parseFloat(childQty);
                            unitParentHistoryObj.ChangeReason = 'LOT SPLITTED SUCCESSFULLY';
                            unitParentHistoryObj.$save();
                            runtimeObjectParent.ChangeReason = 'LOT SPLITTED SUCCESSFULLY';
                            runtimeObjectParent.QtyStarted = parseFloat(runtimeObjectParent.QtyStarted) - parseFloat(childQty);
                            runtimeObjectParent.$save();
                            $.response.status = $.net.http.OK;
                            $.response.setBody(JSON.stringify("Lots Successfully Split and Unit was Created"));
                        }
                        XSDS.Transaction.$commit();
                    } else {
                        $.response.status = $.net.http.BAD_REQUEST;
                        $.response.setBody("JSON Input  " + responseBody);
                    }
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("Lot Not Yet Started On " + operationName);
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Split is Not Allowed on this Operation:" + OperationName + ",Please Check in Configuration");
            }
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    XSDS.Transaction.$rollback();
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}

function getOperationAvailable(operationName) {
    if (ConfigurationValuesObject != null && ConfigurationValuesObject != undefined) {
        var runtimeObject = ConfigurationValuesObject.$find({
            ConfigurationAttribute: {
                AttributeName: 'Lot_Split_Allowed'
            },
            EntityName: operationName,
            AttributeValues: 'true'
        });
        if (runtimeObject != null && runtimeObject != '') return true;
    }
    return false;
}

function CreateUnitsforLots(unitobj, contextObject, unitNumber, currentOperationName, lotQuantity, WorkflowName) {
    var newUnit = null;
    var bomName = unitobj.OrderItemObj.BomKey.BomName;
    var bomRevision = unitobj.OrderItemObj.BomKey.BomRevision;
    var partName = unitobj.PartKey.PartName;
    var partRevision = unitobj.PartKey.PartRevision;
    var orderItemKey = unitobj.OrderItemObj.OrderItemKey;
    var bomObject = BomObject.$get({
        BomName: bomName,
        BomRevision: bomRevision
    });
    var partObject = PartObject.$get({
        PartName: partName,
        PartRevision: partRevision
    });
    var orderItem = OrderItemObject.$get({
        OrderItemKey: parseInt(orderItemKey)
    });
    if (orderItem !== null) {
        var unit = UnitObject.$find({
            UnitNumber: unitNumber
        });
        if (unit !== null) {
            XSDS.Transaction.$rollback();
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Unit Already exist for " + unit.UnitNumber));
        } else {
            newUnit = createUnit(partObject, orderItem, unitNumber, contextObject, WorkflowName);
            if (newUnit !== null) {
                var unitStatusJSON = {};
                var unitHistoryJSON = {};
                unitStatusJSON.CurrentOperationName = currentOperationName;
                unitHistoryJSON.CurrentOperationName = currentOperationName;
                unitStatusJSON.WorkFlowName = WorkflowName;
                unitHistoryJSON.WorkFlowName = WorkflowName;
                unitStatusJSON.CreationTime = new Date();
                unitHistoryJSON.CreationTime = new Date();
                unitStatusJSON.LastModifiedTime = new Date();
                unitHistoryJSON.LastModifiedTime = new Date();
                unitStatusJSON.SelfProcessingAllowed = "TRUE";
                unitStatusJSON.ESignature = "";
                unitHistoryJSON.ESignature = "";
                unitStatusJSON.Status = 'UNIT_QUEUED';
                unitHistoryJSON.Status = 'UNIT_QUEUED';
                unitStatusJSON.QtyCreated = lotQuantity;
                unitHistoryJSON.QtyCreated = lotQuantity;
                var unitStatusObj = new RuntimeUnitObject(unitStatusJSON);
                unitStatusObj.Transactions = logTransaction(contextObject, "UNIT_QUEUED", WorkflowName);
                unitStatusObj.UnitKey = newUnit;
                unitStatusObj.$save();
                var unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                unitHistoryObj.Transactions = logTransaction(contextObject, "UNIT_QUEUED", WorkflowName);
                unitHistoryObj.UnitKey = newUnit;
                unitHistoryObj.$save();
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
    return newUnit;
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
                unitJSON.PlannedQty = 50;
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

function createUnit(partObject, orderItem, unitNumber, context, WorkflowName) {
    var unit = null;
    try {
        if (unitNumber !== undefined && unitNumber !== null && unitNumber !== "") {
            var unitJSON = {};
            unitJSON.UnitNumber = unitNumber;
            unitJSON.PartKey = partObject;
            unitJSON.OrderItemObj = orderItem;
            unit = new UnitObject(unitJSON);
            unit.Transactions = logTransaction(contextObject, "UNIT_QUEUED", WorkflowName);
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

function logTransaction(context, transactionName, WorkflowName) {
    var oJSONTranData = {};
    oJSONTranData.FactoryName = context.FactoryName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.EmployeeId = context.EmployeeName;
    oJSONTranData.ProductionLine = context.ProductionLineName;
    oJSONTranData.EquipmentName = context.EquipmentName;
    oJSONTranData.TransactionName = transactionName;
    oJSONTranData.OperationName = context.OperationName;
    oJSONTranData.WorkFlowName = WorkflowName;
    var transObject = new TransObject(oJSONTranData);
    transObject.$save();
    return transObject;
}

function getNextOperation(workFlowNameValue, currentOperationName) {
    try {
        var oWorkflowDetails = WorkflowDetailsObject.$find({
            WorkflowName: workFlowNameValue,
            SourceOperationName: currentOperationName,
            SourceConnectType: "RightMiddle"
        });
        if (oWorkflowDetails !== null) {
            return oWorkflowDetails.TargetOperationName;
        }
    } catch (exception) {
        throw exception.message;
    }
}

function resetSequence(sequenceName) {
    try {
        var conn = $.db.getConnection();
        conn.prepareStatement("SET SCHEMA \""+schemaName+"\"").execute();
        var pstmt = null;
        pstmt = conn.prepareStatement('ALTER SEQUENCE \"'+schemaName+'\".\"'+schemaName+'.sequence::' + sequenceName + '\"RESTART WITH 1');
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

function getNextKey(sequenceName) {
    var conn = $.db.getConnection();
    conn.prepareStatement("SET SCHEMA \""+schemaName+"\"").execute();
    var pstmt = null;
    pstmt = conn.prepareStatement('SELECT \"'+schemaName+'\".\"'+schemaName+'.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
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