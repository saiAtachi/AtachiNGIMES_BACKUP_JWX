$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var schemaName = $.request.parameters.get('schemaName');
var cdsName = $.request.parameters.get('cdsName');
var MESSAGES = $.import("" + schemaName + ".xsds.shopfloor", "messages");
//var MESSAGES = $."+schemaName+".xsds.shopfloor.messages;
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

var WorkflowStepObject = XSDS.$importEntity(schemaName, cdsName + "WorkflowStep", {}, {
    $schemaName: schemaName
});
var WorkflowDetailsObject = XSDS.$importEntity(schemaName, cdsName + "WorkflowDetails", {}, {
    $schemaName: schemaName
});
var UnitStatusObject = XSDS.$importEntity(schemaName, cdsName + "RuntimeUnitStatus", {
    UnitStatusKey: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitStatusId\""
    }
});
var CommentsObject = XSDS.$importEntity(schemaName, cdsName + "Comments", {
    CommentId: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::CommentId\""
    }
});
var UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {
    UnitKey: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitId\""
    }
});
var TransactionObject = XSDS.$importEntity(schemaName, cdsName + "Transaction", {
    TransactionId: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::TransactionId\""
    }
});
var UnitHistoryObject = XSDS.$importEntity(schemaName, cdsName + "UnitHistory", {
    UnitHistoryKey: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitHistoryId\""
    }
});
var UnitLogForERPObject = XSDS.$importEntity(schemaName, cdsName + "UnitLogForERP", {
    SequenceId: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitHistoryLogId\""
    }
});
var DefectLogObject = XSDS.$importEntity(schemaName, cdsName + "DefectLog", {
    SequenceId: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::DefectLogId\""
    }
});
var ScrapLogObject = XSDS.$importEntity(schemaName, cdsName + "UnitScrapLog", {
    SequenceId: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ScrapLogId\""
    }
});
var NCRLogObject = XSDS.$importEntity(schemaName, cdsName + "NCRLog", {
    SequenceId: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::NCRLogId\""
    }
});
var HoldReleaseLogObject = XSDS.$importEntity(schemaName, cdsNa + "UnitHoldReleaseLog", {
    SequenceId: {
        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::HoldReleaseLogId\""
    }
});
var messageOut = '';
var count = 0,
    count1 = 0,
    count2 = 0;
var aCmd = $.request.parameters.get('cmd');
switch (aCmd) {
    
    case "startUnit":
        processUnit();
        break;
    case "completeUnit":
        processUnit();
        break;
    case "startUnitFailure":
        processUnitFailure();
        break;
    case "completeUnitFailure":
        processUnitFailure();
        break;
      
    default:
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody('Invalid Command');
}

function processUnit() {
    // RuntimeUnitStatus Entity parameters
    var unitValue = $.request.parameters.get('unitKey');
    var currentOperationNameValue = getCurrentOperationName(unitValue); //$.request.parameters.get('currentOperationName'); 
    var workFlowNameValue = $.request.parameters.get('workFlowName');
    var nextOperationNameValue = getNextOperationName(unitValue);
    var entityNameValue = $.request.parameters.get('entityName');
    var qtyValue = $.request.parameters.get('qty');
    var eSign = $.request.parameters.get('ESignature');
    // Transaction Entity parameters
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
    
    if (currentOperationNameValue != null && currentOperationNameValue != '') {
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
                        unitStatusObj.QtyCreated = 0;
                        unitHistoryJSON.Status = unitStatus.unitStarted;
                        unitHistoryJSON.QtyStarted = unitStatusObj.QtyStarted;
                        unitHistoryJSON.QtyCreated = 0;
                        messageOut = messageOut + "Unit Start Initiated...";
                        break;
                    case "completeUnit":
                        unitStatusObj.Status = unitStatus.unitCompleted;
                        unitStatusObj.QtyCompleted = unitStatusObj.QtyStarted;
                        unitStatusObj.QtyStarted = 0;
                        unitHistoryJSON.Status = unitStatus.unitCompleted;
                        unitHistoryJSON.QtyCompleted = unitStatusObj.QtyCompleted;
                        unitHistoryJSON.QtyStarted = 0;
                        unitStatusObj.NextOperationName = nextOperationName;
                        unitHistoryJSON.NextOperationName = nextOperationName;
                        messageOut = messageOut + "Unit Completion Initiated...";
                        break;
                        
                    default:
                        $.response.status = $.net.http.BAD_REQUEST;
                        $.response.setBody('Invalid Command');
                }
                unitStatusObj.Transactions = trxObj;
                unitStatusObj.$save();
                
                var unitHistoryObj1 = new UnitHistoryObject(unitHistoryJSON);
                unitHistoryObj1.Transactions = trxObj;
                unitHistoryObj1.UnitKey = unitStatusObj.UnitKey;
                unitHistoryObj1.$save();
                messageOut = messageOut + "Done.";
                var unitHistoryObj = null;
                createLogforUnit(unitHistoryObj1.UnitHistoryKey);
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
                    unitStatusObj.QtyCompleted = 0;
                    unitHistoryJSON.QtyCompleted = 0;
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
                    unitStatusObj.QtyCompleted = 0;
                    unitHistoryJSON.QtyCompleted = 0;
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
                if (aCmd == "completeUnit" && defectReasonValue != "NA") {
                    addDefectLog(unitHistoryObj.UnitHistoryKey, defectReasonValue, contextIdValue);
                }
                if (aCmd == "startUnit" && currentOperationNameValue != 'End') {
                    aCmd = "completeUnit";
                    processUnit();
                } else {
                    if (nextOperationNameValue != 'End') {
                        aCmd = "startUnit";
                        processUnit();
                    }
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
        $.response.setBody("OK" + currentOperationNameValue);
    }
    
}

function processUnitFailure() {
    // RuntimeUnitStatus Entity parameters
    var completionReasonValue = null;
    var unitValue = $.request.parameters.get('unitKey');
    var currentOperationNameValue = getCurrentOperationName(unitValue); //$.request.parameters.get('currentOperationName'); 
    if (currentOperationNameValue == "Assembly" && count < 3) {
        completionReasonValue = "Fail";
        count = count + 1;
    }
    
    else if (currentOperationNameValue == "ICT" && count1 < 3) {
        completionReasonValue = "Fail";
        count1 = count1 + 1;
    } else completionReasonValue = "Pass";
    var workFlowNameValue = $.request.parameters.get('workFlowName');
    var nextOperationNameValue = getNextOperationName(unitValue);
    var entityNameValue = $.request.parameters.get('entityName');
    var qtyValue = $.request.parameters.get('qty');
    var eSign = $.request.parameters.get('ESignature');
    // Transaction Entity parameters
    var factryIdValue = $.request.parameters.get('factoryId');
    var employeeIdValue = $.request.parameters.get('employeeId');
    var productionLineValue = $.request.parameters.get('productionLine');
    var equipmentNameValue = $.request.parameters.get('equipmentName');
    var operationNameValue = $.request.parameters.get('operationName');
    var contextTypeValue = $.request.parameters.get('contextType');
    var entityKeyValue = $.request.parameters.get('entityKey');
    var defectReasonValue = $.request.parameters.get('defectReason');
    var contextIdValue = $.request.parameters.get('contextId');
    var scrapReasonValue = $.request.parameters.get('scrapReason');
    var holdReleaseReasonValue = $.request.parameters.get('holdReleaseReason');
    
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
                case "startUnitFailure":
                    unitStatusObj.Status = unitStatus.unitStarted;
                    unitStatusObj.QtyStarted = unitStatusObj.QtyCreated;
                    unitStatusObj.QtyCreated = 0;
                    unitHistoryJSON.Status = unitStatus.unitStarted;
                    unitHistoryJSON.QtyStarted = unitStatusObj.QtyStarted;
                    unitHistoryJSON.QtyCreated = 0;
                    messageOut = messageOut + "Unit Start Initiated...";
                    break;
                case "completeUnitFailure":
                    unitStatusObj.Status = unitStatus.unitCompleted;
                    unitStatusObj.QtyCompleted = unitStatusObj.QtyStarted;
                    unitStatusObj.QtyStarted = 0;
                    unitHistoryJSON.Status = unitStatus.unitCompleted;
                    unitHistoryJSON.QtyCompleted = unitStatusObj.QtyCompleted;
                    unitHistoryJSON.QtyStarted = 0;
                    unitStatusObj.NextOperationName = nextOperationName;
                    unitHistoryJSON.NextOperationName = nextOperationName;
                    messageOut = messageOut + "Unit Completion Initiated...";
                    break;
                    
                default:
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody('Invalid Command');
            }
            unitStatusObj.Transactions = trxObj;
            unitStatusObj.$save();
            /*
             * messageOut = unitValue + " unit processed with status " +
             * unitHistoryJSON.Status;
             */
            var unitHistoryObj = new UnitHistoryObject(unitHistoryJSON);
            unitHistoryObj.Transactions = trxObj;
            unitHistoryObj.UnitKey = unitStatusObj.UnitKey;
            unitHistoryObj.$save();
            messageOut = messageOut + "Done.";
            createLogforUnit(unitHistoryObj.UnitHistoryKey);
            if (nextOperationName != 'End' && aCmd == "completeUnitFailure") {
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
                unitStatusObj.QtyCompleted = 0;
                unitHistoryJSON.QtyCompleted = 0;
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
            } else if (nextOperationName == 'End' && aCmd == "completeUnitFailure") {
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
                unitStatusObj.QtyCompleted = 0;
                unitHistoryJSON.QtyCompleted = 0;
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
            
            if (aCmd == "completeUnitFailure" && defectReasonValue != "NA") {
                addDefectLog(unitHistoryObj.UnitHistoryKey, defectReasonValue, contextIdValue);
            }
            if (aCmd == "startUnitFailure" && currentOperationNameValue != 'End') {
                aCmd = "completeUnitFailure";
                processUnitFailure();
            } else {
                if (nextOperationNameValue != 'End') {
                    aCmd = "startUnitFailure";
                    processUnitFailure();
                }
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
    /*} else {
    	$.response.status = $.net.http.OK;
    	$.response.setBody(validationErrors);
    }*/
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
            var contextObj = ContextObject.$get(contextKey);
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
            var contextObj = ContextObject.$get(contextKey);
            if (logType == 'Hold') {
                //if (logObj === null) {
                if (unitObj !== null && contextObj !== null) {
                    logObj = new HoldReleaseLogObject(oJSONEntityData);
                    logObj.UnitKey = unitObj;
                    logObj.HoldContext = contextObj;
                    logObj.$save();
                    messageOut = messageOut + ' Unit Hold Log Created.';
                } else {
                    messageOut = messageOut + 'Either Unit =' + unitKey.UnitKey + 'Context =' + contextKey.ContextId + 'is null';
                }
                /*} else {
                	messageOut = messageOut + ' Unit Hold Log not created.';
                }*/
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
        messageOut = messageOut + ' createHoldReleaseLog::' + JSON.stringify(viewData);
        throw exception;
    }
    return responseBody;
}
// Code Added by ramesh for unit log for ERP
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
// Code Added by ramesh for unit log for ERP
function addDefectLog(unitHistorykey, defectReasonValue, contextIdValue) {
    var defectJSON = {};
    var unitHistoryObj = UnitHistoryObject.$get({
        UnitHistoryKey: unitHistorykey
    });
    var contextObj = ContextObject.$find({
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

function getCurrentOperationName(unitStatusKey) {
    var unitStatusObj;
    try {
        unitStatusObj = UnitStatusObject.$get({
            UnitStatusKey: parseInt(unitStatusKey)
        });
        if (unitStatusObj != null) {
            return unitStatusObj.CurrentOperationName;
        }
    } catch (exception) {
        throw exception.message;
    }
    //return unitStatusObj.CurrentOperationName;
}

function getNextOperationName(unitStatusKey) {
    var unitStatusObj;
    try {
        unitStatusObj = UnitStatusObject.$get({
            UnitStatusKey: parseInt(unitStatusKey)
        });
        if (unitStatusObj != null) {
            return unitStatusObj.NextOperationName;
        }
    } catch (exception) {
        throw exception.message;
    }
    //return unitStatusObj.NextOperationName;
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
