var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var LotsContentObject 				= "";
var RuntimeUnitObject				= "";
var UnitHistoryObject   			= "";
var ContextObject					= "";
var LotLossGainObject   			= "";
var ConfigurationValuesObject 		= "";
var TransObject						= "";
var LotSerializationHistoryObject	= "";
var LotSerializationStatusObject 	= "";
var UnitObject						= "";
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
        ContextObject = XSDS.$importEntity(schemaName, cdsName+"Context", {}, {
            $schemaName: schemaName
        });
        LotLossGainObject = XSDS.$importEntity(schemaName, cdsName+"LotLossGain", {}, {
            $schemaName: schemaName
        });
        ConfigurationValuesObject = XSDS.$importEntity(schemaName, cdsName+"ConfigurationValues", {}, {
            $schemaName: schemaName
        });
        TransObject = XSDS.$importEntity(schemaName, cdsName+"Transaction", {
            TransactionId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::TransactionId\""
            }
        });
        LotSerializationHistoryObject = XSDS.$importEntity(schemaName, cdsName+"LotSerializationHistory", {
            SequenceId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::SeializationLotsequence\""
            }
        });
        LotSerializationStatusObject = XSDS.$importEntity(schemaName, cdsName+"LotSerializationStatus", {}, {
            $schemaName: schemaName
        });
        UnitObject = XSDS.$importEntity(schemaName, cdsName+"Unit");
        
        
        var oJSONEntityData = viewData.JSONEntityData;
        var UnitNumber = oJSONEntityData.UnitNumber;
        var LotQuantity = oJSONEntityData.childQty;
        var Ancestor = oJSONEntityData.Ancestor;
        var ChildLotNumber = oJSONEntityData.ChildLotNumber;
        var WorkFlowName = null;
        var operationName = oJSONEntityData.OperationName;
        var contextId = oJSONEntityData.ContextId;
        var mergedwithUnit = UnitNumber.split("_");
        var mergedwithUnitNumber = null;
        if (mergedwithUnit.length == 1) mergedwithUnitNumber = UnitNumber;
        else if (mergedwithUnit.length == 2) mergedwithUnitNumber = mergedwithUnit[0];
        else if (mergedwithUnit.length == 3) mergedwithUnitNumber = mergedwithUnit[0] + "_" + mergedwithUnit[1];
        var contextObject = ContextObject.$get({
            ContextId: contextId
        });
        var quantity = null;
        if (getOperationAvailable(operationName)) {
            var runtimeObject = RuntimeUnitObject.$find({
                CurrentOperationName: operationName,
                UnitKey: {
                    UnitNumber: ChildLotNumber
                },
                Status: "UNIT_STARTED"
            });
            if (runtimeObject != null && runtimeObject != undefined) {
                var runtimeObjectParent = RuntimeUnitObject.$find({
                    CurrentOperationName: operationName,
                    UnitKey: {
                        UnitNumber: mergedwithUnitNumber
                    },
                    Status: "UNIT_STARTED"
                });
                if (runtimeObjectParent != null && runtimeObjectParent != undefined) {
                    WorkFlowName = runtimeObjectParent.WorkFlowName;
                    if (LotsContentObject != null && LotsContentObject != undefined) {
                        var lotObject = LotsContentObject.$get({
                            ChildLotNumber: ChildLotNumber
                        });
                        if (lotObject != null) {
                            var existlotObject = LotsContentObject.$get({
                                ChildLotNumber: mergedwithUnitNumber
                            });
                            if (existlotObject != null) {
                                existlotObject.LotQuantity = parseFloat(existlotObject.LotQuantity) + parseFloat(lotObject.LotQuantity);
                                existlotObject.$save();
                            }
                            quantity = parseFloat(lotObject.LotQuantity);
                            lotObject.LotQuantity = quantity;
                            lotObject.MergedWithParent = "TRUE";
                            lotObject.MergedAtOperation = operationName;
                            lotObject.Transactions = logTransaction(contextObject, "LOT_MERGED_" + mergedwithUnitNumber, WorkFlowName);
                            lotObject.$save();
                            runtimeObject.Status = 'UNIT_COMPLETED';
                            runtimeObject.QtyCompleted = quantity;
                            runtimeObject.ChangeReason = 'LOTMERGED WITH PARENT' + ChildLotNumber;
                            runtimeObject.$save();
                            runtimeObjectParent.QtyStarted = parseFloat(runtimeObjectParent.QtyStarted) + parseFloat(quantity);
                            runtimeObjectParent.ChangeReason = 'MERGED CHILD LOT NUMBER' + ChildLotNumber;
                            runtimeObjectParent.$save();
                            
                            var SerialruntimeObjectParent = RuntimeUnitObject.$findAll({
                                ProcessedAs: ChildLotNumber
                            });
                            if (SerialruntimeObjectParent != null && SerialruntimeObjectParent != undefined) {
                                for (var i = 0; i < SerialruntimeObjectParent.length; i++) {
                                    var SerialruntimeObject = SerialruntimeObjectParent[i];
                                    SerialruntimeObject.ProcessedAs = mergedwithUnitNumber;
                                    SerialruntimeObject.QtyCompleted = SerialruntimeObject.QtyStarted;
                                    SerialruntimeObject.ChangeReason = 'LOT MERGED WITH PARENT' + mergedwithUnitNumber;
                                    SerialruntimeObject.$save();
                                    var unitObject = UnitObject.$get({
                                        UnitKey: SerialruntimeObjectParent[i].UnitKey.UnitKey
                                    });
                                    var lotSerialization = new LotSerializationHistoryObject();
                                    if (lotSerialization != null && lotSerialization != undefined) {
                                        lotSerialization.UnitKey = unitObject;
                                        lotSerialization.LotNumber = mergedwithUnitNumber;
                                        lotSerialization.CreationTime = new Date();
                                        //lotSerialization.Stage{UnitKey:{UnitNumber:UnitNumber}});
                                        lotSerialization.Stage = "Lot Merged";
                                        lotSerialization.$save();
                                    }
                                    var lotSerializationStatus = LotSerializationStatusObject.$find({
                                        UnitKey: {
                                            UnitNumber: unitObject.UnitNumber
                                        }
                                    });
                                    if (lotSerializationStatus != null && lotSerializationStatus != undefined) {
                                        lotSerializationStatus.Status = "Lot Merged With Parent";
                                        lotSerializationStatus.LotNumber = mergedwithUnitNumber;
                                        lotSerializationStatus.Ancient = '';
                                        lotSerializationStatus.$save();
                                    }
                                }
                            }
                            var unitHitoryObject = UnitHistoryObject.$find({
                                UnitKey: {
                                    UnitNumber: ChildLotNumber
                                },
                                Status: "UNIT_STARTED",
                                CurrentOperationName: operationName
                            });
                            if (unitHitoryObject != null && unitHitoryObject != undefined) {
                                unitHitoryObject.Status = 'UNIT_COMPLETED';
                                unitHitoryObject.QtyCompleted = parseFloat(quantity);
                                unitHitoryObject.ChangeReason = 'LOT MERGED WITH PARENT' + ChildLotNumber;
                                unitHitoryObject.$save();
                            }
                            var unitHitoryParentObject = UnitHistoryObject.$find({
                                UnitKey: {
                                    UnitNumber: mergedwithUnitNumber
                                },
                                Status: "UNIT_STARTED",
                                CurrentOperationName: operationName
                            });
                            if (unitHitoryParentObject != null && unitHitoryParentObject != undefined) {
                                unitHitoryParentObject.QtyStarted = parseFloat(unitHitoryParentObject.QtyStarted) + parseFloat(quantity);
                                unitHitoryParentObject.ChangeReason = 'LOT MERGED WITH PARENT' + ChildLotNumber;
                                unitHitoryParentObject.$save();
                            }
                            $.response.status = $.net.http.OK;
                            $.response.setBody(JSON.stringify(ChildLotNumber + "--Lot Merged Successfully With Parent:" + quantity));
                        }
                        XSDS.Transaction.$commit();
                    } else {
                        $.response.status = $.net.http.BAD_REQUEST;
                        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
                    }
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("Parent Lot Not Yet Started On--" + operationName + "--Please Start");
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Lot Not Yet Started On " + operationName);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("You Cannot Merged with Operation Name" + operationName);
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
    try {
        if (ConfigurationValuesObject != null && ConfigurationValuesObject != undefined) {
            var runtimeObject = ConfigurationValuesObject.$find({
                ConfigurationAttribute: {
                    AttributeName: 'Lot_Merge_Allowed'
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