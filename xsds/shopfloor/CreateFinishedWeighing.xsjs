$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var contentValue = oJSONEntityData.contentValue;
        var lotQuantity = oJSONEntityData.LotQuantity;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        
        var ContextObject = XSDS.$importEntity(schemaName, cdsName + "Context");
        var EquipmentObject = XSDS.$importEntity(schemaName, cdsName + "Equipment");
        var MaterialMasterObject = XSDS.$importEntity(schemaName, cdsName + "FinishedGoodStore");
        var RuntimeUnitStatusObject = XSDS.$importEntity(schemaName, cdsName + "RuntimeUnitStatus");
        var LotLossGainObject = XSDS.$importEntity(schemaName, cdsName + "LotLossGain");
        if (contentValue === "NEW") {} else if (contentValue === "ADD") {
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName + "FinishedWeighing", {
                FinishedWeighingId: {
                    $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::FinishedWeighingId\""
                }
            });
            var contextId = oJSONEntityData.ContextId;
            var batchNo = oJSONEntityData.batchNo;
            var equipmentName = oJSONEntityData.equipmentName;
            var plannedQty = oJSONEntityData.plannedQty;
            var netWeight = oJSONEntityData.weighedQty;
            var grossQty = oJSONEntityData.grossQty;
            var tareQty = oJSONEntityData.tareQty;
            var weighingObj = {};
            var contextObject = ContextObject.$get({
                ContextId: contextId
            });
            weighingObj.BatchNo = batchNo;
            weighingObj.ContextId = contextObject;
            weighingObj.RecommendedWeight = parseFloat(plannedQty);
            weighingObj.EquipmentName = equipmentName;
            weighingObj.Status = "ISSUED";
            weighingObj.GrossWeight = parseFloat(grossQty);
            weighingObj.NetWeight = parseFloat(netWeight);
            weighingObj.TareWeight = parseFloat(tareQty);
            var LotLossGainObjectQuery = LotLossGainObject.$query();
            LotLossGainObjectQuery = LotLossGainObjectQuery.$aggregate({
                LotNumber: true
            });
            LotLossGainObjectQuery = LotLossGainObjectQuery.$addFields({
                TotalLoss: LotLossGainObject.Loss.$sum(),
                TotalGain: LotLossGainObject.Gain.$sum(),
            });
            LotLossGainObjectQuery = LotLossGainObjectQuery.$where(LotLossGainObject.$field("LotNumber").$eq(batchNo));
            var LossGainResults = LotLossGainObjectQuery.$execute();
            if (LossGainResults.length > 0) {
                weighingObj.Loss = parseFloat(LossGainResults[0].TotalLoss);
                weighingObj.Gain = parseFloat(LossGainResults[0].TotalGain);
            } else {
                weighingObj.Loss = 0;
                weighingObj.Gain = 0;
            }
            //*****************************************************
            var entityObj = new WeighingObject(weighingObj);
            entityObj.$save();
            var runtime = RuntimeUnitStatusObject.$find({
                UnitKey: {
                    UnitNumber: batchNo
                }
            });
            runtime.Status = "Ready_To_Dispatch";
            runtime.$save();
            //**********************************************************
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Weighing Issued successfully"));
        } else if (contentValue === "UPDATE") {
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName + "FinishedWeighing");
            var finishedGoodKey = oJSONEntityData.FinishedGoodKey;
            var status = "ISSUED";
            var weighingObj = WeighingObject.$get({
                FinishedGoodKey: finishedGoodKey
            });
            if (weighingObj !== null && weighingObj !== undefined) {
                weighingObj.Status = status;
                weighingObj.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("FinishedGoodStore Sucessfully Updated"));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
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