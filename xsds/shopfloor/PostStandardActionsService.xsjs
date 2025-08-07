var WOApprovalHistory 				=  "";
var WOApprovalStatus 				=  "";
var WorkflowStepObject 				=  "";
var WorkflowDetailsObject 			=  "";
var UnitStatusObject 				=  "";
var CommentsObject 					=  "";
var UnitObject 						=  "";
var TransactionObject 				=  "";
var UnitHistoryObject 				=  "";
var UnitLogForERPObject 			=  "";
var DefectLogObject 				=  "";
var ScrapLogObject 		    		=  "";
var NCRLogObject 					=  "";
var HoldReleaseLogObject 			=  "";
var LotSerializationStatusObject 	= "";



try {
    $.import("sap.hana.xs.libs.dbutils", "xsds");
    var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
    var MESSAGES = "";
    var runtimeArray = [];
    var lotSerializeArray = [];
    var unitHistoryArray = [];
    var transArray = [];
    var createLogArray = [];
    var scrapArray = [];
    var approvalArray = [];
    var approvalStatusArray = [];
    var unitHoldArray = [];
    var unitStatus = {
        unitCreated: 'UNIT_CREATED',
        unitStarted: 'UNIT_STARTED',
        unitCompleted: 'UNIT_COMPLETED',
        unitShipped: 'UNIT_SHIPPED',
        unitScrapped: 'UNIT_SCRAPPED',
        unitOnHold: 'UNIT_ON_HOLD',
        unitQuanrantined: 'UNIT_QUARANTINED',
        unitReleased: 'UNIT_RELEASED',
        unitQueued: 'UNIT_QUEUED',
        unitFinished: 'UNIT_FINISHED'
    };
    var messageOut = '';
    var body = $.request.body;
    var aCmd = "";
    var requestObject = null;
    if (body !== undefined) {
        requestObject = JSON.parse(body.asString());
        var schemaName = requestObject.schemaName;
        var cdsName = requestObject.cdsName;
        var MESSAGES = $.import(schemaName+".xsds.shopfloor", "messages");
        aCmd = requestObject.cmd;
        WOApprovalHistory = XSDS.$importEntity(schemaName, cdsName+"WorkOrderApprovalHistory", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::WOApprovalHistoryId\""
            }
        });
        WOApprovalStatus = XSDS.$importEntity(schemaName, cdsName+"WorkOrderApprovalStatus", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::WOApprovalStatusId\""
            }
        });
        WorkflowStepObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowStep", {}, {
            $schemaName: schemaName
        });
        WorkflowDetailsObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowDetails", {}, {
            $schemaName: schemaName
        });
        UnitStatusObject = XSDS.$importEntity(schemaName, cdsName+"RuntimeUnitStatus", {
            UnitStatusKey: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::UnitStatusId\""
            }
        });
        CommentsObject = XSDS.$importEntity(schemaName, cdsName+"Comments", {
            CommentId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::CommentId\""
            }
        });
        UnitObject = XSDS.$importEntity(schemaName, cdsName+"Unit", {
            UnitKey: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::UnitId\""
            }
        });
        TransactionObject = XSDS.$importEntity(schemaName, cdsName+"Transaction", {
            TransactionId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::TransactionId\""
            }
        });
        UnitHistoryObject = XSDS.$importEntity(schemaName, cdsName+"UnitHistory", {
            UnitHistoryKey: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::UnitHistoryId\""
            }
        });
        UnitLogForERPObject = XSDS.$importEntity(schemaName, cdsName+"UnitLogForERP", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::UnitHistoryLogId\""
            }
        });
        DefectLogObject = XSDS.$importEntity(schemaName, cdsName+"DefectLog", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::DefectLogId\""
            }
        });
        ScrapLogObject = XSDS.$importEntity(schemaName, cdsName+"UnitScrapLog", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::ScrapLogId\""
            }
        });
        NCRLogObject = XSDS.$importEntity(schemaName, cdsName+"NCRLog", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::NCRLogId\""
            }
        });
        HoldReleaseLogObject = XSDS.$importEntity(schemaName, cdsName+"UnitHoldReleaseLog", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::HoldReleaseLogId\""
            }
        });
        LotSerializationStatusObject = XSDS.$importEntity(schemaName, cdsName+"LotSerializationStatus");
    }
    switch (aCmd) {
        case "startUnit":
            processUnit();
            break;
        case "completeUnit":
            processUnit();
            break;
        case "scrapUnit":
            processUnit();
            break;
        case "shipUnit":
            processUnit();
            break;
        case "holdUnit":
            processUnit();
            break;
        case "releaseUnit":
            processUnit();
            break;
        case "quarantineUnit":
            processUnit();
            break;
        case "comments":
            comments();
            break;
        default:
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody('Invalid Command');
    }
} catch (exception) {
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(messageOut + "Exception in StandaredActions =" + exception.message);
} finally {}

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

function processUnit() {
    var unitValue = requestObject.unitKey;
    var currentOperationNameValue = requestObject.currentOperationName;
    var workFlowNameValue = requestObject.workFlowName;
    var nextOperationNameValue = requestObject.nextOperationName;
    var entityNameValue = requestObject.entityName;
    var qtyValue = requestObject.qty;
    var eSign = requestObject.ESignature;
    var factryIdValue = requestObject.factoryId;
    var employeeIdValue = requestObject.employeeId;
    var productionLineValue = requestObject.productionLine;
    var equipmentNameValue = requestObject.equipmentName;
    var operationNameValue = requestObject.operationName;
    var contextTypeValue = requestObject.contextType;
    var entityKeyValue = requestObject.entityKey;
    var completionReasonValue = requestObject.completionReason;
    var defectReasonValue = requestObject.defectReason;
    var contextIdValue = requestObject.contextId;
    var scrapReasonValue = requestObject.scrapReason;
    var holdReleaseReasonValue = requestObject.holdReleaseReason;
    var validationObj = '{"params":[]}';
    var validationJSON = JSON.parse(validationObj);
    validationJSON['params'].push(new MESSAGES.createValidationObject("UNIT_CREATION_VALIDATION", "DOES_OPERATION_EXIST", currentOperationNameValue));
    var validationErrors = MESSAGES.validateParameters(validationJSON);
    if (validationErrors == "") {
        var unitlogJSON = {};
        var unitHistoryJSON = {};
        var trxJSON = {};
        try {
            var unitStatusObj = UnitStatusObject.$get({
                UnitStatusKey: parseInt(unitValue)
            });
            trxJSON.FactryId = factryIdValue;
            trxJSON.TransactionTime = new Date();
            trxJSON.EmployeeId = employeeIdValue;
            trxJSON.ProductionLine = productionLineValue;
            trxJSON.EquipmentName = equipmentNameValue;
            trxJSON.TransactionName = unitStatus.unitCreated;
            trxJSON.OperationName = operationNameValue;
            trxJSON.ContextType = contextTypeValue;
            trxJSON.WorkFlowName = workFlowNameValue;
            trxJSON.EntityName = entityNameValue;
            trxJSON.EntityKey = entityKeyValue;
            var trxObj = new TransactionObject(trxJSON);
            if (unitStatusObj != null && unitStatusObj.UnitKey != null) {
                unitStatusObj.CurrentOperationName = currentOperationNameValue;
                unitHistoryJSON.CurrentOperationName = currentOperationNameValue;
                unitStatusObj.WorkFlowName = workFlowNameValue;
                unitHistoryJSON.WorkFlowName = workFlowNameValue;
                unitHistoryJSON.ESignature = eSign;
                unitStatusObj.LastModifiedTime = new Date();
                unitHistoryJSON.CreationTime = new Date();
                unitHistoryJSON.LastModifiedTime = new Date();
                var nextOperationName = getNextOperationWithReason(currentOperationNameValue, workFlowNameValue, completionReasonValue);
                var unitSerializeObj = UnitObject.$get({
                    UnitKey: unitStatusObj.UnitKey.UnitKey
                });
                var nextWorkflowNameAtEnd = getNextWorkfowNameAtEnd(workFlowNameValue);
                switch (aCmd) {
                    case "startUnit":
                        unitStatusObj.Status = unitStatus.unitStarted;
                        unitStatusObj.QtyStarted = unitStatusObj.QtyCreated;
                        unitHistoryJSON.Status = unitStatus.unitStarted;
                        unitHistoryJSON.QtyStarted = unitStatusObj.QtyStarted;
                        if (unitSerializeObj != null && unitSerializeObj != undefined) {
                            var serializedSplit = unitSerializeObj.UnitNumber.split("_");
                            if (serializedSplit.length > 1) {
                                var lotStatusSerializeObj = LotSerializationStatusObject.$findAll({
                                    LotNumber: unitSerializeObj.UnitNumber
                                });
                                if (lotStatusSerializeObj != null && lotStatusSerializeObj != undefined) {
                                    for (var i = 0; i < lotStatusSerializeObj.length; i++) {
                                        var SerializedStatus = lotStatusSerializeObj[i].UnitKey.UnitKey;
                                        var unitSerializedStatusObj = UnitStatusObject.$find({
                                            UnitKey: {
                                                UnitKey: SerializedStatus
                                            }
                                        });
                                        unitSerializedStatusObj.ProcessedAs = unitSerializeObj.UnitNumber;
                                        unitSerializedStatusObj.Status = unitStatus.unitStarted;
                                        unitSerializedStatusObj.QtyStarted = unitSerializedStatusObj.QtyCreated;
                                        unitSerializedStatusObj.NextOperationName = nextOperationName;
                                        lotSerializeArray[lotSerializeArray.length] = unitSerializedStatusObj;
                                    }
                                }
                            } else {
                                var unitStatusSerializeObj = UnitStatusObject.$findAll({
                                    ProcessedAs: unitSerializeObj.UnitNumber
                                });
                                if (unitStatusSerializeObj != null && unitStatusSerializeObj != undefined) {
                                    for (var i = 0; i < unitStatusSerializeObj.length; i++) {
                                        var SerializedStatus = unitStatusSerializeObj[i];
                                        SerializedStatus.Status = unitStatus.unitStarted;
                                        SerializedStatus.QtyStarted = SerializedStatus.QtyCreated;
                                        SerializedStatus.NextOperationName = nextOperationName;
                                        lotSerializeArray[lotSerializeArray.length] = SerializedStatus;
                                    }
                                }
                            }
                        }
                        messageOut = messageOut + "Unit Start Initiated..." + unitStatusObj.UnitKey.UnitKey;
                        break;
                    case "completeUnit":
                        unitStatusObj.Status = unitStatus.unitCompleted;
                        unitStatusObj.QtyCompleted = unitStatusObj.QtyStarted;
                        unitHistoryJSON.Status = unitStatus.unitCompleted;
                        unitHistoryJSON.QtyCompleted = unitStatusObj.QtyCompleted;
                        unitStatusObj.NextOperationName = nextOperationName;
                        unitHistoryJSON.NextOperationName = nextOperationName;
                        if (unitSerializeObj != null && unitSerializeObj != undefined) {
                            var unitStatusSerializeObj = UnitStatusObject.$findAll({
                                ProcessedAs: unitSerializeObj.UnitNumber
                            });
                            if (unitStatusSerializeObj != null && unitStatusSerializeObj != undefined) {
                                if (nextOperationName != 'End') {
                                    var nextOperation = getNextOperationWithReason(nextOperationName, workFlowNameValue, completionReasonValue);
                                    for (var i = 0; i < unitStatusSerializeObj.length; i++) {
                                        var SerializedStatus = unitStatusSerializeObj[i];
                                        SerializedStatus.Status = unitStatus.unitQueued;
                                        SerializedStatus.QtyCreated = SerializedStatus.QtyStarted;
                                        SerializedStatus.CurrentOperationName = nextOperationName;
                                        SerializedStatus.NextOperationName = nextOperation;
                                        lotSerializeArray[lotSerializeArray.length] = SerializedStatus;
                                        var SerializedUnitHistoryObject = {};
                                        SerializedUnitHistoryObject.CurrentOperationName = nextOperationName;
                                        SerializedUnitHistoryObject.LastModifiedTime = new Date();
                                        SerializedUnitHistoryObject.ESignature = "";
                                        SerializedUnitHistoryObject.Status = unitStatus.unitCompleted;
                                        SerializedUnitHistoryObject.WorkFlowName = workFlowNameValue;
                                        SerializedUnitHistoryObject.QtyCreated = SerializedStatus.QtyCreated;
                                        SerializedUnitHistoryObject.NextOperationName = nextOperation;
                                        SerializedUnitHistoryObject.CreationTime = new Date();
                                        SerializedUnitHistoryObject.Transactions = trxObj;
                                        SerializedUnitHistoryObject.UnitKey = SerializedStatus.UnitKey;
                                        var unitHistoryObj = new UnitHistoryObject(SerializedUnitHistoryObject);
                                        unitHistoryArray[unitHistoryArray.length] = unitHistoryObj;
                                     
                                    }
                                } else if (nextOperationName == 'End') {
                                    for (var i = 0; i < unitStatusSerializeObj.length; i++) {
                                        var SerializedStatus = unitStatusSerializeObj[i];
                                        SerializedStatus.Status = unitStatus.unitFinished;
                                        SerializedStatus.QtyCompleted = SerializedStatus.QtyStarted;
                                        lotSerializeArray[lotSerializeArray.length] = SerializedStatus;
                                        var SerializedUnitHistoryObject = {};
                                        SerializedUnitHistoryObject.LastModifiedTime = new Date();
                                        SerializedUnitHistoryObject.ESignature = "";
                                        SerializedUnitHistoryObject.Status = unitStatus.unitFinished;
                                        SerializedUnitHistoryObject.QtyCreated = SerializedStatus.QtyCreated;
                                        SerializedUnitHistoryObject.CreationTime = new Date();
                                        SerializedUnitHistoryObject.WorkFlowName = workFlowNameValue;
                                        SerializedUnitHistoryObject.Transactions = trxObj;
                                        SerializedUnitHistoryObject.UnitKey = SerializedStatus.UnitKey.UnitKey;
                                        var unitHistoryObj = new UnitHistoryObject(SerializedUnitHistoryObject);
                                        unitHistoryArray[unitHistoryArray.length] = unitHistoryObj;
                                        if (nextWorkflowNameAtEnd != "NA") {
                                            var firstOperationAtEnd = getFirstOperation(nextWorkflowNameAtEnd);
                                            var SerializedStatusAtEnd = unitStatusSerializeObj[i];
                                            SerializedStatusAtEnd.Status = unitStatus.unitQueued;
                                            SerializedStatusAtEnd.QtyCreated = SerializedStatusAtEnd.QtyStarted;
                                            SerializedStatusAtEnd.WorkFlowName = nextWorkflowNameAtEnd;
                                            SerializedStatusAtEnd.CurrentOperationName = firstOperationAtEnd;
                                            lotSerializeArray[lotSerializeArray.length] = SerializedStatusAtEnd;
                                            var SerializedUnitHistoryObjAtEnd = {};
                                            SerializedUnitHistoryObjAtEnd.CurrentOperationName = firstOperationAtEnd;
                                            SerializedUnitHistoryObjAtEnd.LastModifiedTime = new Date();
                                            SerializedUnitHistoryObjAtEnd.ESignature = "";
                                            SerializedUnitHistoryObjAtEnd.Status = unitStatus.unitCompleted;
                                            SerializedUnitHistoryObjAtEnd.WorkFlowName = nextWorkflowNameAtEnd;
                                            SerializedUnitHistoryObjAtEnd.QtyCreated = SerializedStatusAtEnd.QtyCreated;
                                            SerializedUnitHistoryObjAtEnd.CreationTime = new Date();
                                            SerializedUnitHistoryObjAtEnd.Transactions = trxObj;
                                            SerializedUnitHistoryObjAtEnd.UnitKey = SerializedStatusAtEnd.UnitKey;
                                            var unitHistoryObj = new UnitHistoryObject(SerializedUnitHistoryObjAtEnd);
                                            unitHistoryArray[unitHistoryArray.length] = unitHistoryObj;
                                        }
                                    }
                                }
                            }
                        }
                        messageOut = messageOut + "Unit Completion Initiated...";
                        break;
                    case "scrapUnit":
                        unitStatusObj.Status = unitStatus.unitScrapped;
                        unitStatusObj.QtyScrapped = unitStatusObj.QtyStarted;
                        unitHistoryJSON.Status = unitStatus.unitScrapped;
                        unitHistoryJSON.QtyScrapped = unitStatusObj.QtyScrapped;
                        var tempData = {};
                        var scrapData = {};
                        tempData.ScrapTime = new Date();
                        messageOut = messageOut + "Unit Scrap Initiated...";
                        tempData.ScrapReasonCode = scrapReasonValue;
                        tempData.ScrapQty = parseInt(unitStatusObj.QtyScrapped);
                        tempData.ScrapUser = employeeIdValue;
                        scrapData.JSONEntityData = tempData;
                        scrapData.LogKeyData = {
                            UnitKey: {
                                UnitKey: unitStatusObj.UnitKey.UnitKey
                            },
                            ScrapReasonCode: null
                        };
                        scrapData.UnitKeyData = {
                            UnitKey: unitStatusObj.UnitKey.UnitKey
                        };
                        scrapData.ContextKeyData = {
                            ContextId: contextIdValue
                        };
                        createScrapLog(scrapData);
                        break;
                    case "shipUnit":
                        unitStatusObj.Status = unitStatus.unitShipped;
                        unitStatusObj.QtyShipped = parseFloat(qtyValue);
                        unitHistoryJSON.Status = unitStatus.unitShipped;
                        unitHistoryJSON.QtyShipped = parseFloat(qtyValue);
                        break;
                    case "holdUnit":
                        unitStatusObj.Status = unitStatus.unitOnHold;
                        unitStatusObj.QtyOnHold = parseFloat(qtyValue);
                        unitHistoryJSON.Status = unitStatus.unitOnHold;
                        unitHistoryJSON.QtyOnHold = parseFloat(qtyValue);
                        var data = {};
                        var createJSONData = {};
                        data.HoldTime = new Date();
                        data.HoldReasonCode = holdReleaseReasonValue;
                        data.HoldQty = parseInt(qtyValue);
                        data.HoldUser = employeeIdValue;
                        createJSONData.logType = "Hold";
                        createJSONData.JSONEntityData = data;
                        createJSONData.LogKeyData = {
                            UnitKey: {
                                UnitKey: unitStatusObj.UnitKey.UnitKey
                            },
                            ReleaseReasonCode: null
                        };
                        createJSONData.UnitKeyData = {
                            UnitKey: unitStatusObj.UnitKey.UnitKey
                        };
                        createJSONData.ContextKeyData = {
                            ContextId: contextIdValue
                        };
                        messageOut = messageOut + "Unit Hold Initiated...";
                        createHoldReleaseLog(createJSONData);
                        break;
                    case "releaseUnit":
                        unitStatusObj.Status = unitStatus.unitReleased;
                        unitStatusObj.QtyReleased = unitStatusObj.QtyOnHold;
                        unitHistoryJSON.Status = unitStatus.unitReleased;
                        unitHistoryJSON.QtyReleased = unitStatusObj.QtyReleased;
                        var data1 = {};
                        var createJSONData1 = {};
                        data1.ReleaseTime = new Date();
                        data1.ReleaseReasonCode = holdReleaseReasonValue;
                        data1.ReleaseQty = parseInt(unitStatusObj.QtyReleased);
                        data1.ReleaseUser = employeeIdValue;
                        createJSONData1.logType = "Release";
                        createJSONData1.JSONEntityData = data1;
                        createJSONData1.LogKeyData = {
                            UnitKey: {
                                UnitKey: unitStatusObj.UnitKey.UnitKey
                            },
                            ReleaseReasonCode: null
                        };
                        createJSONData1.UnitKeyData = {
                            UnitKey: unitStatusObj.UnitKey.UnitKey
                        };
                        createJSONData1.ContextKeyData = {
                            ContextId: contextIdValue
                        };
                        messageOut = messageOut + "Unit Release Initiated...";
                        createHoldReleaseLog(createJSONData1);
                        break;
                    case "quarantineUnit":
                        unitStatusObj.Status = unitStatus.unitQuanrantined;
                        unitStatusObj.QtyQuarantined = parseFloat(qtyValue);
                        unitHistoryJSON.Status = unitStatus.unitQuanrantined;
                        unitHistoryJSON.QtyQuarantined = parseFloat(qtyValue);
                        break;
                    default:
                        $.response.status = $.net.http.BAD_REQUEST;
                        $.response.setBody('Invalid Command');
                }
                unitStatusObj.Transactions = trxObj;
                runtimeArray[runtimeArray.length] = unitStatusObj;
                unitHistoryJSON.Transactions = trxObj;
                unitHistoryJSON.UnitKey = unitStatusObj.UnitKey;
                var unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                unitHistoryArray[unitHistoryArray.length] = unitHistoryObj;
                messageOut = messageOut + "Done.";
                if (unitStatusObj.Status === unitStatus.unitStarted) {
                    updateWOAStatusAndHistory(unitStatusObj.Status, unitStatusObj.CurrentOperationName, unitValue);
                }
                createLogforUnit(unitHistoryObj.UnitHistoryKey);
                if (nextOperationName != 'End' && aCmd == "completeUnit") {
                    unitStatusObj = UnitStatusObject.$get({
                        UnitStatusKey: parseInt(unitValue)
                    });
                    unitHistoryJSON = {};
                    unitStatusObj.CurrentOperationName = nextOperationName;
                    unitHistoryJSON.CurrentOperationName = nextOperationName;
                    unitStatusObj.LastModifiedTime = new Date();
                    unitHistoryJSON.LastModifiedTime = new Date();
                    unitHistoryJSON.ESignature = "";
                    unitStatusObj.Status = unitStatus.unitQueued;
                    unitHistoryJSON.Status = unitStatusObj.Status;
                    unitStatusObj.QtyCreated = unitStatusObj.QtyCompleted;
                    unitHistoryJSON.QtyCreated = unitStatusObj.QtyCreated;
                    var nextOperation = getNextOperationWithReason(unitHistoryJSON.CurrentOperationName, workFlowNameValue, completionReasonValue);
                    unitStatusObj.NextOperationName = nextOperation;
                    unitHistoryJSON.NextOperationName = nextOperation;
                    unitHistoryJSON.CreationTime = new Date();
                    unitStatusObj.Transactions = trxObj;
                    runtimeArray[runtimeArray.length] = unitStatusObj;
                    unitHistoryJSON.Transactions = trxObj;
                    unitHistoryJSON.UnitKey = unitStatusObj.UnitKey;
                    unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                    unitHistoryArray[unitHistoryArray.length] = unitHistoryObj;
                   
                    messageOut = messageOut + " Unit Moved to " + nextOperationName + ".";
                    createLogforUnit(unitHistoryObj.UnitHistoryKey);
                } else if (nextOperationName == 'End' && aCmd == "completeUnit") {
                    unitStatusObj = UnitStatusObject.$get({
                        UnitStatusKey: parseInt(unitValue)
                    });
                    unitHistoryJSON = {};
                    unitStatusObj.LastModifiedTime = new Date();
                    unitHistoryJSON.LastModifiedTime = new Date();
                    unitHistoryJSON.ESignature = "";
                    unitStatusObj.Status = unitStatus.unitFinished;
                    unitHistoryJSON.Status = unitStatusObj.Status;
                    unitStatusObj.QtyCreated = unitStatusObj.QtyCompleted;
                    unitHistoryJSON.QtyCreated = unitStatusObj.QtyCreated;
                    unitHistoryJSON.CreationTime = new Date();
                    unitStatusObj.Transactions = trxObj;
                    runtimeArray[runtimeArray.length] = unitStatusObj;
                    unitHistoryJSON.Transactions = trxObj;
                    unitHistoryJSON.UnitKey = unitStatusObj.UnitKey;
                    unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                    unitHistoryArray[unitHistoryArray.length] = unitHistoryObj;
                    
                    if (isSingleWorkOrder()) updateWOAStatusAndHistory(unitStatusObj.Status, unitStatusObj.CurrentOperationName, unitValue);
                    if (nextWorkflowNameAtEnd != "NA") {
                        var firstOperationAtEnd = getFirstOperation(nextWorkflowNameAtEnd);
                        var unitStatusObjAtEND = UnitStatusObject.$get({
                            UnitStatusKey: parseInt(unitValue)
                        });
                        var unitHistoryJSONAtEnd = {};
                        unitStatusObjAtEND.CurrentOperationName = firstOperationAtEnd;
                        unitHistoryJSONAtEnd.CurrentOperationName = firstOperationAtEnd;
                        unitHistoryJSONAtEnd.WorkFlowName = nextWorkflowNameAtEnd;
                        unitStatusObjAtEND.WorkFlowName = nextWorkflowNameAtEnd;
                        unitStatusObjAtEND.LastModifiedTime = new Date();
                        unitHistoryJSONAtEnd.LastModifiedTime = new Date();
                        unitHistoryJSONAtEnd.ESignature = "";
                        unitStatusObjAtEND.Status = unitStatus.unitQueued;
                        unitHistoryJSONAtEnd.Status = unitStatusObjAtEND.Status;
                        unitStatusObjAtEND.QtyCreated = unitStatusObjAtEND.QtyCompleted;
                        unitHistoryJSONAtEnd.QtyCreated = unitStatusObjAtEND.QtyCreated;
                        unitHistoryJSONAtEnd.CreationTime = new Date();
                        unitStatusObjAtEND.Transactions = trxObj;
                        runtimeArray[runtimeArray.length] = unitStatusObjAtEND;
                        unitHistoryJSONAtEnd.Transactions = trxObj;
                        unitHistoryJSONAtEnd.UnitKey = unitStatusObjAtEND.UnitKey;
                        unitHistoryObj = new UnitHistoryObject(unitHistoryJSONAtEnd);
                        unitHistoryArray[unitHistoryArray.length] = unitHistoryObj;
                       
                        messageOut = messageOut + " Unit Moved to " + nextWorkflowNameAtEnd + " and " + firstOperationAtEnd + ".";
                        createLogforUnit(unitHistoryObj.UnitHistoryKey);
                    }
                    messageOut = messageOut + " Unit Moved to End of Workflow.";
                    createLogforUnit(unitHistoryObj.UnitHistoryKey);
                }
                if (aCmd == "releaseUnit") {
                    unitStatusObj = UnitStatusObject.$get({
                        UnitStatusKey: parseInt(unitValue)
                    });
                    unitHistoryJSON = {};
                    unitStatusObj.LastModifiedTime = new Date();
                    unitHistoryJSON.LastModifiedTime = new Date();
                    unitStatusObj.Status = unitStatus.unitQueued;
                    unitHistoryJSON.Status = unitStatusObj.Status;
                    unitStatusObj.QtyCreated = unitStatusObj.QtyReleased;
                    unitHistoryJSON.QtyCreated = unitStatusObj.QtyReleased;
                   
                    unitHistoryJSON.CreationTime = new Date();
                    unitStatusObj.Transactions = trxObj;
                    runtimeArray[runtimeArray.length] = unitStatusObj;
                    unitHistoryJSON.Transactions = trxObj;
                    unitHistoryJSON.UnitKey = unitStatusObj.UnitKey;
                    unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                    unitHistoryArray[unitHistoryArray.length] = unitHistoryObj;
                    messageOut = messageOut + " Unit Re-Entered.";
                    createLogforUnit(unitHistoryObj.UnitHistoryKey);
                }
                if (aCmd == "completeUnit" && defectReasonValue != "NA" && defectReasonValue != "") {
                    addDefectLog(unitHistoryObj.UnitHistoryKey, defectReasonValue, contextIdValue);
                }
                LotSerializationStatusObject.$saveAll(lotSerializeArray);
                UnitStatusObject.$saveAll(runtimeArray);
                UnitHistoryObject.$saveAll(unitHistoryArray);
                WOApprovalStatus.$saveAll(approvalStatusArray);
                WOApprovalHistory.$saveAll(approvalArray);
                ScrapLogObject.$saveAll(scrapArray);
                HoldReleaseLogObject.$saveAll(unitHoldArray);
                UnitLogForERPObject.$saveAll(createLogArray);
                $.response.status = $.net.http.CREATED;
                $.response.setBody(messageOut);
            } else {
                messageOut = messageOut + 'Unit status object not found for UnitStatusKey=' + unitValue;
                $.response.status = $.net.http.CREATED;
                $.response.setBody(messageOut);
            }
        } catch (exception) {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody(messageOut + "Exception in ProcessUnit=" + exception.message);
        } finally {}
    } else {
        $.response.status = $.net.http.OK;
        $.response.setBody(validationErrors);
    }
}

function createScrapLog(viewData) {
    var responseBody = "";
    try {
        var oJSONEntityData = viewData.JSONEntityData;
        var logKey = viewData.LogKeyData;
        var unitKey = viewData.UnitKeyData;
        var contextKey = viewData.ContextKeyData;
        if (ScrapLogObject !== undefined && ScrapLogObject !== null) {
            var logObj = ScrapLogObject.$find(logKey);
            var unitObj = UnitObject.$find(unitKey);
            var contextObj = MESSAGES.ContextObject.$find(contextKey);
            if (logObj === null) {
                if (unitObj !== null && contextObj !== null) {
                    logObj = new ScrapLogObject(oJSONEntityData);
                    logObj.UnitKey = unitObj;
                    logObj.ScrapContext = contextObj;
                    scrapArray[scrapArray.length] = logObj;
                    messageOut = messageOut + ' Scrap Log Created.';
                } else {
                    messageOut = messageOut + 'Either Unit =' + unitKey.UnitKey + 'Context =' + contextKey.ContextId + 'is null';
                }
            } else {}
        }
    } catch (exception) {
        throw exception;
    }
    return responseBody;
}

function getNextWorkfowNameAtEnd(workFlowNameAtEnd) {
    var oEntity = MESSAGES.WorkflowObject.$get({
        WorkflowName: workFlowNameAtEnd
    });
    if (oEntity != null && oEntity.LinkedWorkflowName != undefined && oEntity.LinkedWorkflowName != null) {
        return oEntity.LinkedWorkflowName;
    } else {
        return "NA";
    }
}

function createHoldReleaseLog(viewData) {
        var responseBody = "";
        try {
            var oJSONEntityData = viewData.JSONEntityData;
            var logKey = viewData.LogKeyData;
            var unitKey = viewData.UnitKeyData;
            var contextKey = viewData.ContextKeyData;
            var logType = viewData.logType;
            if (HoldReleaseLogObject !== undefined && HoldReleaseLogObject !== null) {
                var logObj = HoldReleaseLogObject.$query().$matching(logKey).$order({
                    $by: HoldReleaseLogObject.HoldTime,
                    $desc: true
                }).$limit(1).$execute();
                var unitObj = UnitObject.$find(unitKey);
                var contextObj = MESSAGES.ContextObject.$find(contextKey);
                if (logType == 'Hold') {
                    if (unitObj !== null && contextObj !== null) {
                        oJSONEntityData.UnitKey = unitObj;
                        oJSONEntityData.HoldContext = contextObj;
                        logObj = new HoldReleaseLogObject(oJSONEntityData);
                        unitHoldArray[unitHoldArray.length] = logObj;
                        messageOut = messageOut + ' Unit Hold Log Created.';
                    } else {
                        messageOut = messageOut + 'Either Unit =' + unitKey.UnitKey + 'Context =' + contextKey.ContextId + 'is null';
                    }
                } else {
                    if (logObj !== null && logObj.length > 0) {
                        var releaseObj = HoldReleaseLogObject.$get({
                            SequenceId: logObj[0].SequenceId
                        });
                        releaseObj.ReleaseTime = oJSONEntityData.ReleaseTime;
                        releaseObj.ReleaseUser = oJSONEntityData.ReleaseUser;
                        releaseObj.ReleaseReasonCode = oJSONEntityData.ReleaseReasonCode;
                        releaseObj.ReleaseQty = oJSONEntityData.ReleaseQty;
                        releaseObj.ReleaseContext = contextObj;
                        unitHoldArray[unitHoldArray.length] = releaseObj;
                        messageOut = messageOut + ' Unit Release Log Created.';
                    } else {
                        messageOut = messageOut + ' Unit Release Log not Created.';
                    }
                }
            }
        } catch (exception) {
            messageOut = messageOut + ' createHoldReleaseLog::' + JSON.stringify(viewData);
            throw exception;
        }
        return responseBody;
    }
function createLogforUnit(unitHistorykey) {
    var unitlogJSON = {};
    var unitlogObj = UnitHistoryObject.$get({
        UnitHistoryKey: unitHistorykey
    });
    if (unitlogObj != null) {
        unitlogJSON.CreationTime = new Date();
        unitlogJSON.ERP_Received = "N";
        messageOut = messageOut + ' ERP Log Created.';
    }
}

function xdr(url, method) {
        var req;
        if (XMLHttpRequest) {
            req = new XMLHttpRequest();
            if ('withCredentials' in req) {
                req.open(method, url, true);
                req.onerror = function() {
                    alert("Error" + req);
                };
                req.onreadystatechange = function() {
                    if (req.readyState === 4) {
                        if (req.status >= 200 && req.status < 400) {
                            var a = JSON.parse(req.responseText);
                            /*
                             * if(array.length==orderArray.length) {
                             */
                            console.log("Erp Received", a);
                            /* } */
                        } else {
                            alert("Response returned with non-OK status=");
                        }
                    }
                };
                req.send();
            }
        }
        else if (XDomainRequest) {
            req = new XDomainRequest();
            req.open(method, url);
            req.onerror = function() {
                alert("Error" + req);
            };
            req.onload = function() {
                alert("Its working=" + req.responseText);
            };
            req.withCredentials = 'true';
            console.log("req=", req);
            req.send();
        } else {
            alert("Response returned with non-OK status=");
        }
    }
function addDefectLog(unitHistorykey, defectReasonValue, contextIdValue) {
    var defectJSON = {};
    var unitHistoryObj = UnitHistoryObject.$get({
        UnitHistoryKey: unitHistorykey
    });
    var contextObj = MESSAGES.ContextObject.$get({
        ContextId: parseInt(contextIdValue)
    });
    if (unitHistoryObj != null) {
        defectJSON.DefectContext = contextObj; // consumedObj.toString();
        defectJSON.UnitHistoryObj = unitHistoryObj;
        defectJSON.DefectCode = defectReasonValue;
        var defectLogObj = new DefectLogObject(defectJSON);
        defectLogObj.$save();
        messageOut = messageOut + " Defect Log Added.";
    }
}

function comments() {
    var commentJSON = {};
    var messageOut = '';
    var comments = requestObject.comments;
    var unitKey = requestObject.unitKey;
    var contextId = requestObject.contextId;
    var CollectedAt = requestObject.CollectedAt;
    try {
        var unitObj = UnitObject.$get({
            UnitKey: parseInt(unitKey)
        });
        var contextObj = MESSAGES.ContextObject.$get({
            ContextId: parseInt(contextId)
        });
        if (unitObj !== null && contextObj !== null) {
            commentJSON.Comment = comments;
            commentJSON.ContexId = contextObj;
            commentJSON.ContextSpecific = true;
            commentJSON.CollectedAt = CollectedAt;
            commentJSON.UnitKey = unitObj;
            commentJSON.CreationTime = new Date();
            var commentObject = new CommentsObject(commentJSON);
            commentObject.$save();
            messageOut = commentJSON.CreationTime.toDateString();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(messageOut);
        } else {
            messageOut = "ContextId or UnitId Not Found";
            $.response.setBody(messageOut);
        }
    } catch (exception) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(exception.message);
    }
}

function getNextOperationWithReason(currentOperationNameValue, workFlowNameValue, completionReason) {
        var keyValue = "";
        try {
            var oworkFlowStep = WorkflowStepObject.$find({
                WorkflowNameParam: {
                    WorkflowName: workFlowNameValue
                },
                SourceName: currentOperationNameValue,
                RightMiddleReason: completionReason
            });
            if (oworkFlowStep === null) {
                oworkFlowStep = WorkflowStepObject.$find({
                    WorkflowNameParam: {
                        WorkflowName: workFlowNameValue
                    },
                    SourceName: currentOperationNameValue,
                    TopCenterReason: completionReason
                });
            }
            if (oworkFlowStep !== null) {
                keyValue = oworkFlowStep.RightMiddleReason;
                if (completionReason === keyValue) {
                    try {
                        var oWorkflowDetails = WorkflowDetailsObject.$find({
                            WorkflowName: workFlowNameValue,
                            SourceOperationName: currentOperationNameValue,
                            SourceConnectType: "RightMiddle"
                        });
                        if (oWorkflowDetails !== null) {
                            return oWorkflowDetails.TargetOperationName;
                        }
                    } catch (exception) {
                        throw exception.message;
                    }
                } else {
                    try {
                        var oDetails = WorkflowDetailsObject.$find({
                            WorkflowName: workFlowNameValue,
                            SourceOperationName: currentOperationNameValue,
                            SourceConnectType: "TopCenter"
                        });
                        if (oDetails !== null) {
                            return oDetails.TargetOperationName;
                        }
                    } catch (exception) {
                        throw exception.message;
                    }
                }
            }
        } catch (exception) {
            throw exception.message;
        }
    }
    // TODO :This Functionality need to be implemented Later
function isSingleWorkOrder() {
    return true;
}

function updateWOAStatusAndHistory(status, opName, unitValue) {
    try {
        var orderObj = UnitStatusObject.$query().$where(UnitStatusObject.UnitStatusKey.$eq(parseInt(unitValue))).$project({
            UnitKey: {
                OrderItemObj: {
                    OrderKey: {
                        OrderNumber: true
                    }
                }
            }
        }).$execute();
        if (orderObj.length > 0 && orderObj[0].UnitKey.OrderItemObj.OrderKey.OrderNumber !== undefined) {
            var orderNumber = orderObj[0].UnitKey.OrderItemObj.OrderKey.OrderNumber;
            var objectWOAH = WOApprovalStatus.$query().$where(WOApprovalStatus.OrderNumber.$eq(orderNumber)).$order({
                $by: WOApprovalStatus.SequenceId,
                $desc: true
            }).$execute();
            if (objectWOAH.length > 0 && objectWOAH[0] !== undefined) {
                var oEntity = WOApprovalStatus.$get({
                    SequenceId: objectWOAH[0].SequenceId
                });
                if (oEntity != null) {
                    oEntity.CurrentOperationName = opName;
                    objectWOAH[0]["CurrentOperationName"] = opName;
                    oEntity.Status = status;
                    objectWOAH[0].Status = status;
                    oEntity.ModifiedTime = new Date();
                    objectWOAH[0].ModifiedTime = new Date();
                    delete objectWOAH[0].SequenceId;
                    var oEntityHistory = new WOApprovalHistory(objectWOAH[0]);
                    approvalArray[approvalArray.length] = oEntityHistory;
                    approvalStatusArray[approvalStatusArray.length] = oEntity;
                    messageOut = messageOut + " Order Updated.";
                }
            }
        }
    } catch (exception) {
        throw exception.message;
    }
}