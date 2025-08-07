// this function is use to add application attribute values.
function addApplicationAttribute(keyData, oJSONEntityData) {
    if (keyData !== undefined && keyData !== null && keyData !== "") {
        var EntityObject = XSDS.$importEntity(schemaName,cdsName+"AttributeMap", {
            MapId: {
                $key:"\""+schemaName+"\".\""+schemaName+".sequence::AttributeMapId\""
            }
        });
        if (EntityObject !== undefined && EntityObject !== null) {
            var oEntity = EntityObject.$find(keyData);
            if (oEntity === null) {
                oEntity = new EntityObject(oJSONEntityData);
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Application Attribute created for " + oJSONEntityData.ApplicationAttribute));
            } else {
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("This Attribute already exist"));
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject);
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Key is null or empty=" + keyData);
    }
}
// this function is use to remove application attribute values.
function removeApplicationAttribute(keyData) {
    if (keyData !== undefined && keyData !== null && keyData !== "") {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName+"AttributeMap", {
            MapId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::AttributeMapId\""
            }
        });
        if (EntityObject !== undefined && EntityObject !== null) {
            var oEntity = EntityObject.$find(keyData);
            if (oEntity !== null) {
                oEntity.$discard();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Application Attribute removed for " + keyData.ApplicationAttribute));
            } else {
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("This Attribute does not exist."));
            }
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name");
    }
}
// this function is use to update use attribute.
function updateUserAttribute(keyData, oJSONEntityData) {
    if (keyData !== undefined && keyData !== null && keyData !== "") {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName+"AttributeMap", {
            MapId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::AttributeMapId\""
            }
        });
        if (EntityObject !== undefined && EntityObject !== null) {
            var oEntity = EntityObject.$find(keyData);
            if (oEntity !== null) {
                var newEntity = EntityObject.$get({
                    MapId: oEntity.MapId
                });
                newEntity.UserAttribute = oJSONEntityData.UserAttribute;
                newEntity.$save();
                responseBody = 'Modification Success for ' + oEntity.ApplicationAttribute;
            } else {
                responseBody = 'This Attribute does not exist.' + oEntity;
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(responseBody));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name");
    }
}
var responseBody = null;
var schemaName="";
var cdsName="";

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var action = viewData.Action;
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
        switch (action) {
            case "addApplicationAttribute":
                addApplicationAttribute(keyData, oJSONEntityData);
                break;
            case "removeApplicationAttribute":
                removeApplicationAttribute(keyData);
                break;
            case "updateUserAttribute":
                updateUserAttribute(keyData, oJSONEntityData);
                break;
            default:
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Action Name=" + action);
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {
	
}