var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var UnitObject = "";
var ContextObject = "";
var LossGainObject = "";
var LotsContentObject = "";
var RuntimeUnitObject = "";
var UnitHistoryObject = "";
var ConfigurationValuesObject = "";
var TransObject = "";
var WorkflowDetailsObject = "";
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var sEntityName = oJSONEntityData.EntityName;
        var lotnumber = oJSONEntityData.LotNumber;
        var unitnumber = oJSONEntityData.Unitkey;
        var contextnumber = oJSONEntityData.ContextKey;
        var lotnumber = oJSONEntityData.LotNumber;
        var OperationName = oJSONEntityData.OperationName;
        var workFlowName = null;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {
            UnitKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitKey\""
            }
        });
        ContextObject = XSDS.$importEntity(schemaName, cdsName + "Context", {}, {
            $schemaName: schemaName
        });
        LossGainObject = XSDS.$importEntity(schemaName, cdsName + "LotLossGain", {
            SequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::LotSequenceId\""
            }
        });
        LotsContentObject = XSDS.$importEntity(schemaName, cdsName + "LotContents", {}, {
            $schemaName: schemaName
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
        ConfigurationValuesObject = XSDS.$importEntity(schemaName, cdsName + "ConfigurationValues", {}, {
            $schemaName: schemaName
        });
        TransObject = XSDS.$importEntity(schemaName, cdsName + "Transaction", {
            TransactionId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::TransactionId\""
            }
        });
        WorkflowDetailsObject = XSDS.$importEntity(schemaName, cdsName + "WorkflowDetails", {}, {
            $schemaName: schemaName
        });
        if (getOperationAvailable(OperationName)) {
            var runtimeObjectChild = RuntimeUnitObject.$find({
                CurrentOperationName: OperationName,
                UnitKey: {
                    UnitNumber: lotnumber
                },
                Status: "UNIT_STARTED"
            });
            if (runtimeObjectChild != null && runtimeObjectChild != undefined) {
                workFlowName = runtimeObjectChild.WorkFlowName;
                if (LossGainObject !== undefined && LossGainObject !== null) {
                    var contextObject = ContextObject.$get({
                        ContextId: contextnumber
                    });
                    var entityObject = {};
                    entityObject.LotNumber = lotnumber;
                    entityObject.UnitKey = UnitObject.$get({
                        UnitKey: unitnumber
                    });
                    entityObject.OperationName = oJSONEntityData.OperationName;
                    entityObject.UserName = oJSONEntityData.UserName;
                    entityObject.ContextKey = contextObject;
                    entityObject.Loss = parseFloat(oJSONEntityData.Loss);
                    entityObject.Gain = parseFloat(oJSONEntityData.Gain);
                    entityObject.ReasonCodeName = oJSONEntityData.ReasonCodeName;
                    entityObject.AdjustmentDate = oJSONEntityData.AdjustmentDate;
                    entityObject.CurrentQuantity = parseFloat(oJSONEntityData.CurrentQuantity);
                    entityObject.OriginalQuantity = parseFloat(oJSONEntityData.OriginalQuantity);
                    entityObject.Transactions = logTransaction(contextObject, "Lot Loss/Gain", workFlowName);
                    var oEntity = new LossGainObject(entityObject);
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Loss and Gain Records Created Sucessfully."));
                    if (parseFloat(oJSONEntityData.Loss) > 0) {
                        runtimeObjectChild.QtyStarted = parseFloat(runtimeObjectChild.QtyStarted) - parseFloat(oJSONEntityData.Loss);
                        runtimeObjectChild.ChangeReason = 'Lot Lossed Qty:' + oJSONEntityData.Loss;
                    } else if (parseFloat(oJSONEntityData.Gain) > 0) {
                        runtimeObjectChild.QtyStarted = parseFloat(runtimeObjectChild.QtyStarted) + parseFloat(oJSONEntityData.Gain);
                        runtimeObjectChild.ChangeReason = 'Lot Gained Qty:' + oJSONEntityData.Gain;
                    }
                    runtimeObjectChild.$save();
                    var lotContentsObject = LotsContentObject.$find({
                        UnitKey: {
                            UnitNumber: lotnumber
                        }
                    });
                    if (lotContentsObject != null && lotContentsObject != undefined) {
                        if (parseFloat(oJSONEntityData.Loss) > 0) {
                            lotContentsObject.LotQuantity = parseFloat(lotContentsObject.LotQuantity) - parseFloat(oJSONEntityData.Loss);
                        } else if (parseFloat(oJSONEntityData.Gain) > 0) {
                            lotContentsObject.LotQuantity = parseFloat(lotContentsObject.LotQuantity) - parseFloat(oJSONEntityData.Gain);
                        }
                        lotContentsObject.$save();
                    }
                    var unitHitoryObject = UnitHistoryObject.$find({
                        UnitKey: {
                            UnitNumber: lotnumber
                        },
                        Status: "UNIT_STARTED",
                        CurrentOperationName: OperationName
                    });
                    if (unitHitoryObject != null && unitHitoryObject != undefined) {
                        if (parseFloat(oJSONEntityData.Loss) > 0) {
                            unitHitoryObject.QtyStarted = parseFloat(unitHitoryObject.QtyStarted) - parseFloat(oJSONEntityData.Loss);
                            unitHitoryObject.ChangeReason = 'Lot Lossed Qty:' + oJSONEntityData.Loss;
                        } else if (parseFloat(oJSONEntityData.Gain) > 0) {
                            unitHitoryObject.QtyStarted = parseFloat(unitHitoryObject.QtyStarted) + parseFloat(oJSONEntityData.Gain);
                            unitHitoryObject.ChangeReason = 'Lot Gained Qty:' + oJSONEntityData.Gain;
                        }
                        unitHitoryObject.$save();
                    }
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("Invalid Entity Name=" + EntityObject);
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Child Lot Not Yet Started On " + OperationName);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Loss/Gain is Not Allowed on this Operation- " + OperationName + " Please Configure in Configuration Operation.");
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}

function getOperationAvailable(operationName) {
    try {
        if (ConfigurationValuesObject != null && ConfigurationValuesObject != undefined) {
            var runtimeObject = ConfigurationValuesObject.$find({
                ConfigurationAttribute: {
                    AttributeName: 'Lot_Loss_Gain_Allowed'
                },
                EntityName: operationName,
                AttributeValues: 'true'
            });
            if (runtimeObject != null && runtimeObject != '' && runtimeObject != undefined) return true;
        }
        return false;
    } catch (exception) {
        throw exception.message;
    }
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