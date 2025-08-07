function getEntityKey(obj1) {
    var result = "";
    for (var key in obj1) {
        if (result === "") result = result + obj1[key];
        else result = result + "__" + obj1[key];
    }
    return result;
}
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
        var cdsName    = viewData.cdsName;
       
        var partFlag = true;
        var PartObj = null;
        for (var key in oJSONEntityData) {
            responseBody = responseBody + "1";
            if (oJSONEntityData[key] instanceof Object) {
                responseBody = responseBody + "2";
                if (oJSONEntityData[key].SubEntity !== "Part") {
                    var EntityObject1 = XSDS.$importEntity(schemaName, cdsName + oJSONEntityData[key].SubEntity, {}, {
                        $schemaName: schemaName
                    });
                    responseBody = responseBody + "3";
                    if (oJSONEntityData[key].SubEntity !== "WorkflowStep") var oEntity1 = EntityObject1.$get(oJSONEntityData[key].Key);
                    else var oEntity1 = EntityObject1.$find(oJSONEntityData[key].Key);
                    oJSONEntityData[key] = oEntity1;
                    responseBody = responseBody + "4";
                } else {
                    if (partFlag) {
                        PartObj = XSDS.$importEntity(schemaName, cdsName + oJSONEntityData[key].SubEntity, {}, {
                            $schemaName: schemaName
                        });
                        partFlag = false;
                    } else {}
                    responseBody = responseBody + "8";
                    var oEntity1 = PartObj.$get(oJSONEntityData[key].Key);
                    oJSONEntityData[key] = oEntity1;
                    responseBody = responseBody + "9";
                }
            }
        }
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                responseBody = responseBody + "5";
                var oEntity = EntityObject.$get(keyData);
                var oEntityCompare = oEntity;
                if (oEntity === null) {
                    oJSONEntityData.ModificationAllowed = "TRUE";
                    oJSONEntityData.DeletionAllowed = "TRUE";
                    oEntity = new EntityObject(oJSONEntityData);
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Object Created Successfully==> " + getEntityKey(keyData)));
                }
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
    responseBody = responseBody + ' [' + exception.message + ']';
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}