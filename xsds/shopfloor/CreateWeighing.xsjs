$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

var BomObject ="";
var ContextObject= "";	
var BomItemObject ="";
var PartObject ="";
var EquipmentObject ="";
var MaterialMasterObject =""; 
var WeighingOrderObject ="";
var WeighingUnitObject = "";
							 
							 
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var contentValue = oJSONEntityData.contentValue;
        var lotQuantity = oJSONEntityData.LotQuantity;
        var ContextId = oJSONEntityData.ContextId;
        
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName;
        
        
        
         BomObject 			= XSDS.$importEntity(schemaName, cdsName+"Bom");
         ContextObject 		= XSDS.$importEntity(schemaName, cdsName+"Context");
         BomItemObject 		= XSDS.$importEntity(schemaName, cdsName+"BomItem");
         PartObject 		= XSDS.$importEntity(schemaName, cdsName+"Part");
         EquipmentObject 	= XSDS.$importEntity(schemaName, cdsName+"Equipment");
         MaterialMasterObject 	= XSDS.$importEntity(schemaName, cdsName+"MaterialMaster");
         WeighingOrderObject 	= XSDS.$importEntity(schemaName, cdsName+"Orders");
         WeighingUnitObject 	= XSDS.$importEntity(schemaName, cdsName+"Unit");
        
        
        var contextObject_weigh = ContextObject.$get({
            ContextId: ContextId
        });
        if (contentValue === "NEW") {
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"Weighing", {
                WeighingId: {
                    $key: "\""+schemaName+"\".\""+schemaName+".sequence::WeighingId\""
                }
            });
            var batchNo = oJSONEntityData.batchNo;
            var bomName = oJSONEntityData.bomName;
            var splitBomName = bomName.split("__");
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
                    var weighingArray = [];
                  
                    for (var i = 0; i < bomItemObject.length; i++) {
                      
                        var unitJSON = {};
                        unitJSON.ContextId = contextObject_weigh;
                        unitJSON.BomKey = bomObject;
                        unitJSON.Type = oJSONEntityData.Type;
                        unitJSON.PartKey = PartObject.$find({
                            PartName: bomItemObject[i].PartKey.PartName,
                            PartRevision: bomItemObject[i].PartKey.PartRevision
                        });
                        unitJSON.RecommendedWeight = (bomItemObject[i].PlannedQty / 100) * lotQuantity;
                        unitJSON.EquipmentName = oJSONEntityData.equipmentName;
                        if (oJSONEntityData.Type == 'Batch Drive') {
                            var WeighingOrderObjKey = WeighingOrderObject.$find({
                                PlannedOrderNumber: {
                                    PlanOrderNumber: oJSONEntityData.batchNo
                                }
                            })
                            var WeighingUnitObjKey = WeighingUnitObject.$find({
                                OrderItemObj: {
                                    OrderKey: {
                                        OrderKey: WeighingOrderObjKey.OrderKey
                                    }
                                }
                            })
                            ////unitJSON.BatchNo = WeighingUnitObjKey.UnitNumber;
                            unitJSON.BatchNo=oJSONEntityData.lotnumber
                            unitJSON.Status = "OPEN";
                            unitJSON.PlanOrder = batchNo;
                        } else {
                            var WeighingOrderObjKey = WeighingOrderObject.$find({
                                PlannedOrderNumber: {
                                    PlanOrderNumber: oJSONEntityData.batchNo
                                }
                            })
                            var WeighingUnitObjKey = WeighingUnitObject.$find({
                                OrderItemObj: {
                                    OrderKey: {
                                        OrderKey: WeighingOrderObjKey.OrderKey
                                    }
                                }
                            })
                            unitJSON.Status = "RESERVED";
                            unitJSON.PlanOrder = batchNo;
                            ////unitJSON.BatchNo = WeighingUnitObjKey.UnitNumber;
                            unitJSON.BatchNo=oJSONEntityData.lotnumber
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
            var weighingId = oJSONEntityData.WeighingId;
            var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"Weighing");
            var WeighingOrderObjKey = WeighingOrderObject.$find({
                PlannedOrderNumber: {
                    PlanOrderNumber: oJSONEntityData.batchNo
                }
            })
            var WeighingUnitObjKey = WeighingUnitObject.$find({
                OrderItemObj: {
                    OrderKey: {
                        OrderKey: WeighingOrderObjKey.OrderKey
                    }
                }
            })
            var weighingObj = WeighingObject.$get({
                WeighingId: weighingId
            });
            if (weighingObj != null && weighingObj != undefined) {
            	
                ////var batchNo = WeighingUnitObjKey.UnitNumber;
            	var batchNo=oJSONEntityData.lotnumber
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
                
                if (weighingObj.ActualWeight != null && weighingObj.ActualWeight != '') finalqty = parseFloat(weighingObj.ActualWeight) + parseFloat(weighedQty);
                else finalqty = parseFloat(weighedQty);
                weighingObj.BatchNo = batchNo;
                weighingObj.ContextId = contextObject_weigh;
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
                    if (materialMasterObject.TotalQuantity != undefined) {
                        materialMasterObject.TotalQuantity = parseFloat(materialMasterObject.TotalQuantity) - parseFloat(weighedQty);
                    }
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
} finally {
	
}