$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData 		= JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var contentValue 	= oJSONEntityData.contentValue;
        var lotQuantity 	= oJSONEntityData.LotQuantity;
        
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName;
        
        
        var BomObject 		= XSDS.$importEntity(schemaName, cdsName+"Bom");
        var ContextObject 	= XSDS.$importEntity(schemaName, cdsName+"Context");
        var BomItemObject 	= XSDS.$importEntity(schemaName, cdsName+"BomItem");
        var PartObject 		= XSDS.$importEntity(schemaName, cdsName+"Part");
        var EquipmentObject = XSDS.$importEntity(schemaName, cdsName+"Equipment");
        var MaterialMasterObject = XSDS.$importEntity(schemaName, cdsName+"MaterialMaster");
        
        
        if (contentValue === "NEW") {
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"Weighing", {
                WeighingId: {
                    $key:"\""+schemaName+"\".\""+schemaName+".sequence::WeighingId\""
                }
            });
            var ContextId = oJSONEntityData.ContextId;
            var batchNo = oJSONEntityData.batchNo;
            var bomName = oJSONEntityData.bomName;
            var splitBomName = bomName.split("__");
            var contextObject = ContextObject.$get({
                ContextId: ContextId
            });
            var bomObject = BomObject.$get({
                BomName: splitBomName[0],
                BomRevision: splitBomName[1]
            });
            if (bomObject != null && bomObject != undefined) {
                var bomItemObject = BomItemObject.$findAll({
                    BomKey: {
                        BomName: bomObject.BomName,
                        BomRevision: bomObject.BomRevision
                    }
                });
                if (bomItemObject != null && bomItemObject != undefined) {
                    for (var i = 0; i < bomItemObject.length; i++) {
                        var partObject = PartObject.$get({
                            PartName: bomItemObject[i].PartKey.PartName,
                            PartRevision: bomItemObject[i].PartKey.PartRevision
                        });
                        if (partObject != null && partObject != undefined) {
                            var unitJSON = {};
                            unitJSON.BatchNo = batchNo;
                            unitJSON.ContextId = contextObject;
                            unitJSON.BomKey = bomObject;
                            unitJSON.PartKey = partObject;
                            unitJSON.RecommendedWeight = (bomItemObject[i].PlannedQty / 100) * lotQuantity;
                            unitJSON.Status = "OPEN";
                            var weighingObj = new WeighingObject(unitJSON);
                            weighingObj.$save();
                            $.response.status = $.net.http.OK;
                            $.response.setBody(JSON.stringify("Weighing Sucessfully Created"));
                        } else {
                            $.response.status = $.net.http.OK;
                            $.response.setBody(JSON.stringify("Weighing Sucessfully Creatced" + bomItemObject[i].PartKey.PartName + "__" + bomItemObject[i].PartKey.PartRevision));
                        }
                    }
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody(responseBody);
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
            }
        } else if (contentValue === "ADD") {
            var weighingId = oJSONEntityData.WeighingId;
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"Weighing");
            var weighingObj = WeighingObject.$get({
                WeighingId: weighingId
            });
            if (weighingObj != null && weighingObj != undefined) {
                var contextId = oJSONEntityData.ContextId;
                var batchNo = oJSONEntityData.batchNo;
                var bomName = oJSONEntityData.bomName;
                var partName = oJSONEntityData.partName;
                var equipmentName = oJSONEntityData.equipmentName;
                var plannedQty = oJSONEntityData.plannedQty;
                var weighedQty = oJSONEntityData.weighedQty;
                var taredQty = oJSONEntityData.tareQty;
                var grossQty = oJSONEntityData.grossQty;
                var ingredient = oJSONEntityData.ingredient;
                var receivingBatchNumber = oJSONEntityData.receivingBatchNumber;
                var finalqty = null;
                var contextObject = ContextObject.$get({
                    ContextId: contextId
                });
                if (weighingObj.ActualWeight != null && weighingObj.ActualWeight != '') finalqty = parseFloat(weighingObj.ActualWeight) + parseFloat(weighedQty);
                else finalqty = parseFloat(weighedQty);
                weighingObj.BatchNo = batchNo;
                weighingObj.ContextId = contextObject;
                weighingObj.IngredientName = ingredient;
                weighingObj.RecommendedWeight = parseFloat(plannedQty);
                weighingObj.ActualWeight = finalqty;
                weighingObj.GrossWeight = grossQty;
                weighingObj.TareWeight = taredQty;
                weighingObj.EquipmentName = equipmentName;
                weighingObj.ReceivingBatchNumber = receivingBatchNumber;
                if (finalqty === parseFloat(plannedQty)) weighingObj.Status = "ISSUED";
                else weighingObj.Status = "OPEN";
               
                weighingObj.$save();
                var partSplit = partName.split("__");
                var materialMasterObject = MaterialMasterObject.$find({
                    PartNumber: partSplit[0],
                    PartRevision: partSplit[1],
                    BatchNumber: receivingBatchNumber
                });
                if (materialMasterObject != undefined && materialMasterObject != null) {
                    if (materialMasterObject.ConsumedQuantity != undefined && materialMasterObject.ConsumedQuantity != null) {
                        materialMasterObject.ConsumedQuantity = parseFloat(materialMasterObject.ConsumedQuantity) + parseFloat(weighedQty);
                    } else {
                        materialMasterObject.ConsumedQuantity = parseFloat(weighedQty);
                    }
                    materialMasterObject.TotalQuantity = parseFloat(materialMasterObject.TotalQuantity) - parseFloat(weighedQty);
                    materialMasterObject.$save();
                }
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("Weighing Sucessfully Added" + partSplit[0] + "," + partSplit[1] + "," + receivingBatchNumber));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
            }
        } else if (contentValue === "UPDATE") {
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"Weighing");
            var weighingId = oJSONEntityData.WeighingId;
            var status = "ISSUED";
            var weighingObj = WeighingObject.$get({
                WeighingId: weighingId
            });
            if (weighingObj !== null && weighingObj !== undefined) {
                weighingObj.Status = status;
                weighingObj.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("Weighing Sucessfully Updated"));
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