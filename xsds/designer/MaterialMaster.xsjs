var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var partNumber = oJSONEntityData.PartNumber;
        var poNumber = oJSONEntityData.PONumber;
        var actualQuantity = oJSONEntityData.ActualQuantity;
        var receivingQuantity = oJSONEntityData.ReceivedQuantity;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var PartMasterObject = XSDS.$importEntity(schemaName, cdsName + "MaterialMaster", {
            PartMasterKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::MaterialMaster\""
            }
        });
        var oEntity = PartMasterObject.$find({
            PONumber: poNumber,
            PartNumber: partNumber
        });
        if (oEntity != null && oEntity != undefined) {
            oEntity.ActualQuantity = parseFloat(oEntity.ActualQuantity) + parseFloat(actualQuantity);
            oEntity.ReceivedQuantity = parseFloat(oEntity.ReceivedQuantity) + parseFloat(receivingQuantity);
            oEntity.$save();
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Material Receiving Updated Successfully"));
        } else {
            var entityObj = new PartMasterObject(oJSONEntityData);
            entityObj.$save();
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Material Receiving Created Successfully"));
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