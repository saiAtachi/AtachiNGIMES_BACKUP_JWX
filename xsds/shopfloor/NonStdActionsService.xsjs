$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var MESSAGES = $.import(""+schemaName+".xsds.shopfloor", "messages");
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
var schemaName = ""
var cdsName = "";
var WorkflowStepObject = "";
var WorkflowDetailsObject = "";
var UnitStatusObject = "";
var CommentsObject = "";
var UnitObject = "";
var TransactionObject = "";
var UnitHistoryObject = "";
var UnitLogForERPObject = "";
var DefectLogObject = "";
var ScrapLogObject = "";
var NCRLogObject = "";
var HoldReleaseLogObject = "";

var messageOut = '';
var body = $.request.body;
var aCmd = $.request.parameters.get('cmd');
var requestObject = null;
if (body !== undefined) {
    requestObject = JSON.parse(body.asString());
    schemaName = requestObject.schemaName;
    cdsName = requestObject.cdsName;
    WorkflowStepObject = XSDS.$importEntity(schemaName, cdsName + "WorkflowStep", {}, {
        $schemaName: schemaName
    });
    WorkflowDetailsObject = XSDS.$importEntity(schemaName, cdsName + "WorkflowDetails", {}, {
        $schemaName: schemaName
    });
    UnitStatusObject = XSDS.$importEntity(schemaName, cdsName + "RuntimeUnitStatus", {
        UnitStatusKey: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitStatusId\""
        }
    });
    CommentsObject = XSDS.$importEntity(schemaName, cdsName + "Comments", {
        CommentId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::CommentId\""
        }
    });
    UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {
        UnitKey: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitId\""
        }
    });
    TransactionObject = XSDS.$importEntity(schemaName, cdsName + "Transaction", {
        TransactionId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::TransactionId\""
        }
    });
    UnitHistoryObject = XSDS.$importEntity(schemaName, cdsName + "UnitHistory", {
        UnitHistoryKey: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitHistoryId\""
        }
    });
    UnitLogForERPObject = XSDS.$importEntity(schemaName, cdsName + "UnitLogForERP", {
        SequenceId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitHistoryLogId\""
        }
    });
    DefectLogObject = XSDS.$importEntity(schemaName, cdsName + "DefectLog", {
        SequenceId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::DefectLogId\""
        }
    });
    ScrapLogObject = XSDS.$importEntity(schemaName, cdsName + "UnitScrapLog", {
        SequenceId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ScrapLogId\""
        }
    });
    NCRLogObject = XSDS.$importEntity(schemaName, cdsName + "NCRLog", {
        SequenceId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::NCRLogId\""
        }
    });
    HoldReleaseLogObject = XSDS.$importEntity(schemaName, cdsName + "UnitHoldReleaseLog", {
        SequenceId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::HoldReleaseLogId\""
        }
    });
}
switch (aCmd) {
    /*
     * case "createUnit": createUnit(); break;
     */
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

function processUnit() {
    var unitValue = $.request.parameters.get('unitKey');
    var currentOperationNameValue = $.request.parameters.get('currentOperationName');
    var workFlowNameValue = $.request.parameters.get('workFlowName');
    var nextOperationNameValue = $.request.parameters.get('nextOperationName');
    var entityNameValue = $.request.parameters.get('entityName');
    var qtyValue = $.request.parameters.get('qty');
    var eSign = $.request.parameters.get('ESignature');
    var factryIdValue = $.request.parameters.get('factoryId');
    var employeeIdValue = $.request.parameters.get('employeeId');
    var productionLineValue = $.request.parameters.get('productionLine');
    var equipmentNameValue = $.request.parameters.get('equipmentName');
    var operationNameValue = $.request.parameters.get('operationName');
    var contextTypeValue = $.request.parameters.get('contextType');
    var entityKeyValue = $.request.parameters.get('entityKey');
    var completionReasonValue = $.request.parameters.get('completionReason');
    var defectReasonValue = $.request.parameters.get('defectReason');
    var contextIdValue = $.request.parameters.get('contextId');
    var scrapReasonValue = $.request.parameters.get('scrapReason');
    var holdReleaseReasonValue = $.request.parameters.get('holdReleaseReason');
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
                switch (aCmd) {
                    case "startUnit":
                        unitStatusObj.Status = unitStatus.unitStarted;
                        unitStatusObj.QtyStarted = unitStatusObj.QtyCreated;
                        //unitStatusObj.QtyCreated = 0;
                        unitHistoryJSON.Status = unitStatus.unitStarted;
                        unitHistoryJSON.QtyStarted = unitStatusObj.QtyStarted;
                        messageOut = messageOut + "Unit Start Initiated...";
                        break;
                    case "completeUnit":
                        unitStatusObj.Status = unitStatus.unitCompleted;
                        unitStatusObj.QtyCompleted = unitStatusObj.QtyStarted;
                        unitHistoryJSON.Status = unitStatus.unitCompleted;
                        unitHistoryJSON.QtyCompleted = unitStatusObj.QtyCompleted;
                        unitStatusObj.NextOperationName = nextOperationName;
                        unitHistoryJSON.NextOperationName = nextOperationName;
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
                unitStatusObj.$save();
                var unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                unitHistoryObj.Transactions = trxObj;
                unitHistoryObj.UnitKey = unitStatusObj.UnitKey;
                unitHistoryObj.$save();
                messageOut = messageOut + "Done.";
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
                    unitStatusObj.$save();
                    unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                    unitHistoryObj.Transactions = trxObj;
                    unitHistoryObj.UnitKey = unitStatusObj.UnitKey;
                    unitHistoryObj.$save();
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
                    unitStatusObj.$save();
                    unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                    unitHistoryObj.Transactions = trxObj;
                    unitHistoryObj.UnitKey = unitStatusObj.UnitKey;
                    unitHistoryObj.$save();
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
                    unitStatusObj.$save();
                    unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
                    unitHistoryObj.Transactions = trxObj;
                    unitHistoryObj.UnitKey = unitStatusObj.UnitKey;
                    unitHistoryObj.$save();
                    messageOut = messageOut + " Unit Re-Entered.";
                    createLogforUnit(unitHistoryObj.UnitHistoryKey);
                }
                if (aCmd == "completeUnit" && defectReasonValue != "NA") {
                    addDefectLog(unitHistoryJSON.UnitHistoryKey, defectReasonValue, contextIdValue);
                }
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
                    logObj.$save();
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

function createHoldReleaseLog(viewData) {
    var responseBody = "";
    try {
        var oJSONEntityData = viewData.JSONEntityData;
        var logKey = viewData.LogKeyData;
        var unitKey = viewData.UnitKeyData;
        var contextKey = viewData.ContextKeyData;
        var logType = viewData.logType;
        if (HoldReleaseLogObject !== undefined && HoldReleaseLogObject !== null) {
            var logObj = HoldReleaseLogObject.$find(logKey);
            var unitObj = UnitObject.$find(unitKey);
            var contextObj = MESSAGES.ContextObject.$find(contextKey);
            if (logType == 'Hold') {
                if (logObj === null) {
                    if (unitObj !== null && contextObj !== null) {
                        logObj = new HoldReleaseLogObject(oJSONEntityData);
                        logObj.UnitKey = unitObj;
                        logObj.HoldContext = contextObj;
                        logObj.$save();
                        logObj.$save();
                        messageOut = messageOut + ' Unit Hold Log Created.';
                    } else {
                        messageOut = messageOut + 'Either Unit =' + unitKey.UnitKey + 'Context =' + contextKey.ContextId + 'is null';
                    }
                } else {
                    messageOut = messageOut + ' Unit Hold Log not created.';
                }
            } else {
                if (logObj !== null) {
                    logObj.ReleaseTime = oJSONEntityData.ReleaseTime;
                    logObj.ReleaseUser = oJSONEntityData.ReleaseUser;
                    logObj.ReleaseReasonCode = oJSONEntityData.ReleaseReasonCode;
                    logObj.ReleaseQty = oJSONEntityData.ReleaseQty;
                    logObj.ReleaseContext = contextObj;
                    logObj.$save();
                    messageOut = messageOut + ' Unit Release Log Created.';
                } else {
                    messageOut = messageOut + ' Unit Release Log not Created.';
                }
            }
        }
    } catch (exception) {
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
        unitlogJSON.JSONUnitRecord = JSON.stringify(unitlogObj); // consumedObj.toString();
        unitlogJSON.CreationTime = new Date();
        unitlogJSON.ERP_Received = "N";
        unitlogJSON.UnitCompletedRecords = unitlogObj;
        var unitlogObject = new UnitLogForERPObject(unitlogJSON);
        unitlogObject.$save();
        messageOut = messageOut + ' ERP Log Created.';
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
        defectJSON.DefectContext = contextObj;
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
    var comments = $.request.parameters.get('comments');
    var unitKey = $.request.parameters.get('unitKey');
    var contextId = $.request.parameters.get('contextId');
    var CollectedAt = $.request.parameters.get('CollectedAt');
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