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
        var cdsName    = viewData.cdsName
        
        
        var BomObject 		= XSDS.$importEntity(schemaName, cdsName+"Pbom");
        var ContextObject 	= XSDS.$importEntity(schemaName, cdsName+"Context");
        var BomItemObject 	= XSDS.$importEntity(schemaName, cdsName+"PbomItem");
        var PartObject 		= XSDS.$importEntity(schemaName, cdsName+"PackingMaterial");
        var MaterialMasterObject = XSDS.$importEntity(schemaName, cdsName+"PackingMaster");
        var WeighingOrderObject  = XSDS.$importEntity(schemaName, cdsName+"Orders");
        var WeighingUnitObject   = XSDS.$importEntity(schemaName, cdsName+"Unit");
        
        var contextObject = ContextObject.$get({
            ContextId: oJSONEntityData.ContextId
        });
        if (contentValue === "NEW") {
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"PackWeighing", {
                PackWeighingId: {
                    $key: "\""+schemaName+"\".\""+schemaName+".sequence::PackWeighingId\""
                }
            });
            var ContextId = oJSONEntityData.ContextId;
            var batchNo = oJSONEntityData.batchNo;
            var bomName = oJSONEntityData.bomName;
            var splitBomName = bomName.split("__");
            var bomObject = BomObject.$get({
                PbomName: splitBomName[0],
                PbomRevision: splitBomName[1]
            });
            if (bomObject != null && bomObject != undefined) {
                var bomItemObject = BomItemObject.$findAll({
                    PbomKey: {
                        PbomName: bomObject.PbomName,
                        PbomRevision: bomObject.PbomRevision
                    }
                });

                if (bomItemObject != null && bomItemObject != undefined) {
                    var weighingArray = [];
                    for (var i = 0; i < bomItemObject.length; i++) {
                        var unitJSON = {};
                        unitJSON.ContextId = contextObject;
                        unitJSON.PbomKey = bomObject;
                        unitJSON.Type = oJSONEntityData.Type;
                        unitJSON.PartKey = PartObject.$find({
                            PackingMaterialName: bomItemObject[i].PartKey.PackingMaterialName
                        });
                        unitJSON.RecommendedWeight = bomItemObject[i].PlannedQty;
                        if (oJSONEntityData.Type == 'Batch Drive') {
                            var WeighingOrderObjKey = WeighingOrderObject.$find({
                                PlannedOrderNumber: {
                                    PlanOrderNumber: oJSONEntityData.batchNo
                                }
                            })
                            var WeighingUnitObjKey = WeighingUnitObject.$find({
                                OrderItemObj: {
                                    OrderItemKey: WeighingOrderObjKey.OrderKey
                                }
                            })
                            unitJSON.BatchNo = WeighingUnitObjKey.UnitNumber;
                            unitJSON.PlanOrder = batchNo;
                            unitJSON.Status = "RESERVED";
                        }
                       
                        weighingArray[weighingArray.length] = new WeighingObject(unitJSON);
                    }
                    WeighingObject.$saveAll(weighingArray);
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify("Weighing Sucessfully Created", weighingArray));
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody(responseBody);
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
            }
        } else if (contentValue === "ADD") {
            var weighingId = oJSONEntityData.PackWeighingId;
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"PackWeighing");
            var weighingObj = WeighingObject.$get({
                PackWeighingId: weighingId
            });
            if (weighingObj != null && weighingObj != undefined) {
                var batchNo = oJSONEntityData.batchNo;
                var bomName = oJSONEntityData.bomName;
                var partName = oJSONEntityData.partName;
                var plannedQty = oJSONEntityData.plannedQty;
                var weighedQty = oJSONEntityData.weighedQty;
                var taredQty = oJSONEntityData.tareQty;
                var grossQty = oJSONEntityData.grossQty;
                var receivingBatchNumber = oJSONEntityData.receivingBatchNumber;
                var finalqty = null;
                if (weighingObj.ActualWeight != null && weighingObj.ActualWeight != '') finalqty = parseFloat(weighingObj.ActualWeight) + parseFloat(weighedQty);
                else finalqty = parseFloat(weighedQty);
                weighingObj.PlanOrder = batchNo;
                weighingObj.ContextId = contextObject;
                weighingObj.RecommendedWeight = parseFloat(plannedQty);
                weighingObj.ActualWeight = finalqty;
                weighingObj.GrossWeight = parseFloat(grossQty);
                weighingObj.TareWeight = parseFloat(taredQty);
                weighingObj.ReceivingBatchNumber = receivingBatchNumber;
                if (finalqty === parseFloat(plannedQty)) weighingObj.Status = "ISSUED";
                else weighingObj.Status = "RESERVED";
                weighingObj.$save();
                var materialMasterObject = MaterialMasterObject.$find({
                    PackingMaterialNumber: partName,
                    BatchNumber: receivingBatchNumber
                });
                if (materialMasterObject != undefined && materialMasterObject != null) {
                    materialMasterObject.RemainingQuantity = parseFloat(materialMasterObject.RemainingQuantity) - parseFloat(weighedQty);
                    materialMasterObject.$save();
                }
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("Weighing Sucessfully Added" + partName + "," + receivingBatchNumber));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
            }
        } else if (contentValue === "UPDATE") {
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"PackWeighing");
            var weighingId = oJSONEntityData.PackWeighingId;
            var status = "ISSUED";
            var weighingObj = WeighingObject.$get({
                PackWeighingId: weighingId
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