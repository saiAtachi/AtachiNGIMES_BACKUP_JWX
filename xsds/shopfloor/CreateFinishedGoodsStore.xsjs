$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var contentValue = oJSONEntityData.contentValue;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var RuntimeUnitObject = XSDS.$importEntity(schemaName, cdsName + "RuntimeUnitStatus");
        if (contentValue === "NEW") {
            var FinishedGoodStoreObject = XSDS.$importEntity(schemaName, cdsName + "FinishedGoodStore", {
                FinishedGoodKey: {
                    $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::FinishedGoodKey\""
                }
            });
            if (FinishedGoodStoreObject != null && FinishedGoodStoreObject != undefined) {
                var unitJSON = {};
                unitJSON.CustomerName = oJSONEntityData.customerName;
                unitJSON.CustomerOrderNumber = oJSONEntityData.customerOrderNumber;
                unitJSON.CustomerOrderDate = new Date(oJSONEntityData.customerOrderDate);
                unitJSON.ProductName = oJSONEntityData.partNumber;
                unitJSON.Quantity = oJSONEntityData.Quantity;
                unitJSON.Price = oJSONEntityData.price;
                unitJSON.BatchNumber = oJSONEntityData.batchNo;
                unitJSON.DeliveryDate = new Date(oJSONEntityData.deliveryDate);
                unitJSON.ShippingRemarks = oJSONEntityData.shippingRemarks;
                unitJSON.ShippingInstruction = oJSONEntityData.shippingInformation;
                unitJSON.CreatedBy = oJSONEntityData.ContextId;
                unitJSON.ApprovedBy = '';
                unitJSON.ProductStatus = "OPEN";
                var weighingObj = new FinishedGoodStoreObject(unitJSON);
                weighingObj.$save();
                var runtimeObject = RuntimeUnitObject.$find({
                    UnitKey: {
                        UnitNumber: oJSONEntityData.batchNo
                    }
                });
                if (runtimeObject != null && runtimeObject != undefined) {
                    runtimeObject.Status = "UNIT_DELIVERED";
                    runtimeObject.$save();
                }
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("Create Finished Goods Created Sucessfully"));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
            }
        } else if (contentValue === "UPDATE") {
            var FinishedGoodStoreObject = XSDS.$importEntity(schemaName, cdsName + "FinishedGoodStore");
            var finishedGoodKey = oJSONEntityData.finishedGoodKey;
            var finishedObj = FinishedGoodStoreObject.$get({
                FinishedGoodKey: finishedGoodKey
            });
            if (finishedObj !== null && finishedObj !== undefined) {
                finishedObj.AuthorizedBy = oJSONEntityData.authorizedBy;
                finishedObj.AuthorizedDate = new Date();
                finishedObj.ProductStatus = "AUTHORIZED";
                finishedObj.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("Finished Goods Sucessfully Updated"));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
            }
        } else if (contentValue === "FINALUPDATE") {
            var FinishedGoodStoreObject = XSDS.$importEntity(schemaName, cdsName + "FinishedGoodStore");
            var finishedGoodKey = oJSONEntityData.finishedGoodKey;
            var finishedObj = FinishedGoodStoreObject.$get({
                FinishedGoodKey: finishedGoodKey
            });
            if (finishedObj !== null && finishedObj !== undefined) {
                finishedObj.ApprovedQuantity = parseFloat(finishedObj.ApprovedQuantity) - parseFloat(oJSONEntityData.weighedQty);
                finishedObj.AuthorizedDate = new Date();
                if (finishedObj.ApprovedQuantity == 0) finishedObj.ProductStatus = "DELIVERED";
                finishedObj.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("Finished Goods Sucessfully Shipped"));
                var runtimeObject = RuntimeUnitObject.$find({
                    UnitKey: {
                        UnitNumber: finishedObj.BatchNumber
                    }
                });
                if (runtimeObject != null && runtimeObject != undefined) {
                    runtimeObject.Status = "UNIT_SHIPPED";
                    runtimeObject.$save();
                }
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