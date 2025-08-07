var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
        var sessionUser = viewData.SessionUser;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                for (var index = 0; index < oJSONEntityData.MemberName.length; index++) {
                    var key = {
                        MemberName: oJSONEntityData.MemberName[index],
                        MemberType: oJSONEntityData.MemberType,
                        GroupName: oJSONEntityData.GroupName
                    };
                    var oEntity = EntityObject.$get(key);
                    if (oJSONEntityData.Action === "ADD") {
                        if (oEntity !== null) {
                            responseBody = "FALSE";
                        } else {
                            oEntity = new EntityObject(key);
                            oEntity.$save();
                            responseBody = "TRUE";
                        }
                    } else if (oJSONEntityData.Action === "REMOVE") {
                        if (oEntity === null) {
                            responseBody = "FALSE";
                        } else {
                            oEntity.$discard();
                            responseBody = "TRUE";
                        }
                    }
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(responseBody));
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name");
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Name is null or empty");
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