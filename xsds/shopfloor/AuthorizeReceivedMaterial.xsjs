var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var patMasterKey = oJSONEntityData.PartMasterKey;
        var authorizedBy = oJSONEntityData.ESigUserId;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var PartMasterObject = XSDS.$importEntity(schemaName, cdsName + "MaterialMaster", {
            PartMasterKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::MaterialMaster\""
            }
        });
        var entityObject = PartMasterObject.$get({
            PartMasterKey: patMasterKey
        });
        entityObject.AuthorizedBy = authorizedBy;
        entityObject.QCStatus = "AUTHORIZED";
        entityObject.$save();
        $.response.status = $.net.http.OK;
        $.response.setBody(JSON.stringify("Material Authorized Successfully for Receiving Batch# " + entityObject.BatchNumber));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}