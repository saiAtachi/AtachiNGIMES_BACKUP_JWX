// this function is use to get consumption log id.
var responseBody = "";
var ConsumedQty = 0;
var PlannedQty = 0;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var ConsumptionLogForERPObject = XSDS.$importEntity(schemaName, cdsName + "ConsumptionLogForERP", {
            LogId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ConsumptionLogId\""
            }
        });
        var ConsumptionPlanObject = XSDS.$importEntity(schemaName, cdsName + "ConsumptionPlan", {}, {
            $schemaName: schemaName
        });
        var ConsumptionRecordObject = XSDS.$importEntity(schemaName, cdsName + "ConsumptionRecord", {
            ConsumptionRecordKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ConsumptionRecordId\""
            }
        });
        var BomItemObject = XSDS.$importEntity(schemaName, cdsName + "BomItem", {}, {
            $schemaName: schemaName
        });
        var PartObject = XSDS.$importEntity(schemaName, cdsName + "Part", {}, {
            $schemaName: schemaName
        });
        var WorkflowKeyObject = XSDS.$importEntity(schemaName, cdsName + "Workflow", {}, {
            $schemaName: schemaName
        });
        var ContextIdObject = XSDS.$importEntity(schemaName, cdsName + "Context", {}, {
            $schemaName: schemaName
        });
        var UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {}, {
            $schemaName: schemaName
        });
        var FinishedGoodStoreObject = XSDS.$importEntity(schemaName, cdsName + "FinishedGoodStore");
        var oJSONEntityData = viewData.JSONEntityData;
        var ContextId = oJSONEntityData.ContextId;
        var partNumber = oJSONEntityData.partNumber;
        var partRevision = oJSONEntityData.partRevision;
        var productName = oJSONEntityData.productName
        var unitNumberTF = oJSONEntityData.unitNumberTF;
        var quantityTF = oJSONEntityData.quantityTF;
        var partSerial = oJSONEntityData.partSerial;
        var match = oJSONEntityData.Match;
        var match1 = oJSONEntityData.Match1;
        var conObj = ConsumptionRecordObject.$query().$matching(match).$aggregate({
            PlannedQty: true
        }).$addFields({
            ConsumedQty: ConsumptionRecordObject.ConsumedQty.$sum()
        });
        var oEntity = conObj.$execute();
        if (JSON.stringify(oEntity) !== {}) {
            if (oEntity[0] != undefined) ConsumedQty = parseFloat(oEntity[0].ConsumedQty) + parseFloat(quantityTF);
            else ConsumedQty = parseFloat(quantityTF);
            if (oEntity[0] != undefined) PlannedQty = parseFloat(oEntity[0].PlannedQty);
            else {
                var conObj1 = ConsumptionPlanObject.$query().$matching(match1);
                var oEntity1 = conObj1.$execute();
                PlannedQty = parseFloat(oEntity1[0].PlannedQty);
            }
        } else {
            var conObj1 = ConsumptionPlanObject.$query().$matching(match1).$aggregate({
                PlannedQty: true
            });
            var oEntity1 = conObj1.$execute();
            ConsumedQty = parseFloat(quantityTF);
            PlannedQty = parseFloat(oEntity1[0].PlannedQty);
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("nOT oK"));
        }
        if (ConsumedQty > PlannedQty) {
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Please Enter the Quantity Less Than Planned Qty"));
        } else {
            if (ConsumptionRecordObject != null && ConsumptionRecordObject != undefined) {
                if (FinishedGoodStoreObject !== null && FinishedGoodStoreObject !== undefined) {
                    var Entity = FinishedGoodStoreObject.$find({
                        ProductName: productName
                    });
                    if (Entity !== null && Entity !== undefined) {
                        var consumptionEntity = ConsumptionPlanObject.$find(match1);
                        /*$query().$matching(match1);
                        var consumptionEntity  = consumptionPlan.$execute();*/
                        var bomObject = BomItemObject.$get({
                            BomItemName: consumptionEntity.BomItemKey.BomItemName
                        });
                        var partObject = PartObject.$get({
                            PartName: consumptionEntity.PartKey.PartName,
                            PartRevision: parseInt(consumptionEntity.PartKey.PartRevision)
                        });
                        var consumedData = {};
                        consumedData.UnitKey = UnitObject.$get({
                            UnitKey: consumptionEntity.UnitKey.UnitKey
                        });
                        consumedData.ConsumedPart = partObject;
                        consumedData.PartType = partObject.PartType;
                        consumedData.PartSerial = partSerial;
                        consumedData.BomItemKey = bomObject;
                        consumedData.ConsumedQty = parseFloat(quantityTF);
                        consumedData.PlannedQty = parseFloat(PlannedQty);
                        consumedData.Sequence = bomObject.Sequence.toString();
                        consumedData.ConsumptionStartTime = new Date();
                        consumedData.ConsumptionEndTime = new Date();
                        consumedData.WorkflowKey = WorkflowKeyObject.$get({
                            WorkflowName: bomObject.WorkflowKey.WorkflowName
                        });
                        consumedData.WorkFlowStep = bomObject.WorkFlowStep;
                        consumedData.ContextId = ContextIdObject.$get({
                            ContextId: parseInt(ContextId)
                        });
                        consumedData.Operation = oJSONEntityData.Operation;
                        consumedData.UserName = oJSONEntityData.UserName;
                        consumedData.Comments = "Consumed";
                        var consumedObject = new ConsumptionRecordObject(consumedData);
                        consumedObject.$save();
                        if (consumptionEntity.ConsumedQty != null && consumptionEntity.ConsumedQty != undefined) consumptionEntity.ConsumedQty = parseFloat(consumptionEntity.ConsumedQty) + parseFloat(quantityTF);
                        else consumptionEntity.ConsumedQty = parseFloat(quantityTF);
                        consumptionEntity.$save();
                        $.response.status = $.net.http.OK;
                        $.response.setBody(JSON.stringify("Successfully Consumed"));
                        var totalQty = Entity.TotalQuantity;
                        if (totalQty !== null && totalQty !== undefined) {
                            var QTY = parseFloat(Entity.TotalQuantity) - parseFloat(quantityTF);
                            var consumeQTY = parseFloat(Entity.ConsumedQuantity) + parseFloat(quantityTF);
                            Entity.ConsumedQuantity = parseFloat(consumeQTY);
                            Entity.TotalQuantity = parseFloat(QTY) /*.toString()*/ ;
                            Entity.$save();
                        } else {
                            var QTY = parseFloat(Entity.ApprovedQuantity) - parseFloat(quantityTF);
                            Entity.ConsumedQuantity = parseFloat(quantityTF);
                            Entity.TotalQuantity = parseFloat(QTY);
                            Entity.$save();
                        }
                    } else {
                        $.response.status = $.net.http.OK;
                        $.response.setBody(JSON.stringify("Material not available in Stock."));
                    }
                }
            }
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}