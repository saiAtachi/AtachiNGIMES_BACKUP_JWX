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
        var schemaDeatails = viewData[viewData.length - 1]["schemaDetails"];
        var schemaName = schemaDeatails.schemaName;
        var cdsName = schemaDeatails.cdsName;
        var PREVENTION = $.import(schemaName + ".xsds.shopfloor", "DeleteAndModifyPreventionForDesignerObjects");
        var ContextObject = XSDS.$importEntity(schemaName, cdsName + "Context", {}, {
            $schemaName: schemaName
        });
        var CheckListObject = XSDS.$importEntity(schemaName, cdsName + "CheckList", {}, {
            $schemaName: schemaName
        });
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + "CheckListData", {}, {
            $schemaName: schemaName
        });
        var contextFlag = true;
        var contextObj = null;
        var oJSONEntityData = viewData.createJSONData;
        for (var rootIndex = 0; rootIndex < viewData.length - 1; rootIndex++) {
            var lotArray = viewData[rootIndex].UnitKeyArray;
            if (lotArray == null) {
                var sEntityName = viewData[rootIndex].EntityName;
                var oJSONEntityData = viewData[rootIndex].JSONEntityData;
                var keyData = viewData[rootIndex].KeyData;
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
                            var newEntity = new EntityObject(oJSONEntityData);
                            newEntity.$save();
                            $.response.status = $.net.http.CREATED;
                            $.response.setBody(JSON.stringify("Object Modified and Saved Successfully==> " + sEntityName
                                /* + changes */
                            ));
                        } else {
                            $.response.status = $.net.http.CREATED;
                            $.response.setBody(JSON.stringify("No Changes to Modify==> " + sEntityName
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
            } else {
                for (var Index = 0; Index < lotArray.length; Index++) {
                    var sEntityName = viewData[rootIndex].EntityName;
                    var oJSONEntityData = viewData[rootIndex].JSONEntityData;
                    viewData[rootIndex].KeyData.UnitKey = lotArray[Index];
                    var keyData = viewData[rootIndex].KeyData;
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
                    oJSONEntityData.UnitKey = lotArray[Index];
                    if (EntityObject !== undefined && EntityObject !== null) {
                        responseBody = responseBody + "6";
                        var oEntity = EntityObject.$get(keyData);
                        var oEntityCompare = oEntity;
                        if (oEntity !== null) {
                            var changes = compareJSONObjects(oJSONEntityData, oEntityCompare);
                            if (changes !== "") {
                                oEntity.$discard();
                                var newEntity = new EntityObject(oJSONEntityData);
                                newEntity.$save();
                                $.response.status = $.net.http.CREATED;
                                $.response.setBody(JSON.stringify("Object Modified and Saved Successfully==> " + sEntityName
                                    /*+ changes */
                                ));
                            } else {
                                $.response.status = $.net.http.CREATED;
                                $.response.setBody(JSON.stringify("No Changes to Modify==> " + sEntityName));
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