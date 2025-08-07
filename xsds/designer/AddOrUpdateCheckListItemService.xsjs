// this function is use to compare two objects. obj1 is new objects and obj2 is existing objects.
function compareJSONObjects(obj1, obj2) {
    var result = "";
    for (var key1 in obj1) {
        for (var key2 in obj2) {
            if (key1 === key2) {
                // result = result+"["+key1+","+key2+"]";
                if (obj2[key2] != obj1[key1]) result = " [" + result + key1 + ' modified from ' + obj2[key2] + ' to ' + obj1[key1] + ', ';
            }
        }
    }
    if (result == "") {
        return result;
    } else {
        return result + " ] ";
    }
}
// this function is use to get entity key.
function getEntityKey(obj1) {
    var result = "";
    for (var key in obj1) {
        if (result === "") result = result + obj1[key];
        else result = result + "__" + obj1[key];
    }
    return result;
}
// this function is use to create and modify entity.
var responseBody = null;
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
 
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName: schemaName
            });
            var CheckListObject = XSDS.$importEntity(schemaName, cdsName+"CheckList", {}, {
                $schemaName: schemaName
            });
            var checkListObj = CheckListObject.$get({
                CheckListName: keyData.CheckListName
            });
            if (checkListObj !== undefined && checkListObj !== null) {
                var oEntity = EntityObject.$get(keyData);
                var oEntityCompare = oEntity;
                if (oEntity !== null) {
                    var changes = compareJSONObjects(oJSONEntityData, oEntityCompare);
                    if (changes !== "") {
                        oEntity.$discard();
                        var newEntity = new EntityObject(oJSONEntityData);
                        newEntity.$save();
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("CheckList Modified and Saved Successfully."));
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("No Changes to Modifiy. "));
                    }
                } else {
                    oEntity = new EntityObject(oJSONEntityData);
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("CheckList Created Successfully."));
                }
            } else {
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("CheckList Object Not Available==> " + keyData.CheckListName));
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
} finally {}