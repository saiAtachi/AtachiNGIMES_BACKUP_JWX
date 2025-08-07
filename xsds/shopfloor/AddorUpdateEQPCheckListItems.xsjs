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
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var PREVENTION = $.import(schemaName + ".xsds.shopfloor", "DeleteAndModifyPreventionForDesignerObjects");
        var ContextObject = XSDS.$importEntity(schemaName, cdsName + "Context", {}, {
            $schemaName: schemaName
        });
        var CheckListObject = XSDS.$importEntity(schemaName, cdsName + "CheckList", {}, {
            $schemaName: schemaName
        });
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + "EQPCheckListData", {}, {
            $schemaName: schemaName
        });
        var contextFlag = true;
        var contextObj = null;
        for (var rootIndex = 0; rootIndex < viewData.length; rootIndex++) {
            var sEntityName = viewData[rootIndex].EntityName;
            var oJSONEntityData = viewData[rootIndex].JSONEntityData;
            var keyData = viewData[rootIndex].KeyData;
            //oJSONEntityData = keyData;
            var sessionUser = viewData[rootIndex].SessionUser;
            if (contextFlag) {
                contextObj = ContextObject.$get({
                    ContextId: viewData[rootIndex].ContextId
                });
                PREVENTION.preventDeleteAndModify(CheckListObject, {
                    "CheckListName": sEntityName
                })
                contextFlag = false;
            }
            oJSONEntityData.Context = contextObj;
            if (EntityObject !== undefined && EntityObject !== null) {
                responseBody = responseBody + "5";
                var oEntity = EntityObject.$get(keyData);
                var oEntityCompare = oEntity;
                if (oEntity !== null) {
                    var changes = compareJSONObjects(oJSONEntityData, oEntityCompare);
                    if (changes !== "") {
                        oEntity.$discard();
                        //oJSONEntityData.CheckListItemName = keyData.CheckListItemName;
                        //oJSONEntityData.CheckListName = keyData.CheckListName;
                        //oJSONEntityData.EquipmentLogId = keyData.EquipmentLogId;
                        var newEntity = new EntityObject(oJSONEntityData);
                        newEntity.$save();
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("Object Modified and Saved Successfully==> " + sEntityName
                            /* + changes */
                        ));
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("No Changes to Modifiy==> " + sEntityName
                            /*
                             * + changes
                             */
                        ));
                    }
                } else {
                    oEntity = new EntityObject(oJSONEntityData);
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Object Created Successfully==> " + sEntityName));
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Entity Name is null or empty");
            }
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