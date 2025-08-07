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

function logModelTransaction(actionName, changeDesc, entityName, entityKey, sessionUser) {
    var oJSONTranData = {};
    oJSONTranData.MethodName = actionName;
    oJSONTranData.TransactionName = actionName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.InputParameters = body.asString();
    oJSONTranData.ChangedBy = sessionUser;
    oJSONTranData.ChangeDescription = changeDesc;
    oJSONTranData.EntityName = entityName;
    oJSONTranData.EntityKey = getEntityKey(entityKey);
    var ModelTransaction = XSDS.$importEntity(schemaName, cdsName+"ModelTransaction", {
        TransactionId: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::modelTransactionId\""
        }
    });
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}
var responseBody = "";
var schemaName="";
var cdsName="";

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var BomEditorObject = XSDS.$importEntity(schemaName, cdsName+"BomEditor", {
    BomEditorKey: {
        $key: "\""+schemaName+"\".\""+schemaName+".sequence::BomItemId\""
    }
});
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
        var sessionUser = viewData.SessionUser;
        var partFlag = true;
        var PartObj = null;
        
        schemaName = viewData.schemaName;
        cdsName    = viewData.cdsName;
        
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
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+ sEntityName, {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                responseBody = responseBody + "5";
                var oEntity = EntityObject.$get(keyData);
                var oEntityCompare = oEntity;
                if (oEntity !== null) {
                    if (oEntity.ModificationAllowed !== "FALSE") {
                        var changes = compareJSONObjects(oJSONEntityData, oEntityCompare);
                        if (changes !== "") {
                            var bomEditor = {}
                            bomEditor.BomItemName = oJSONEntityData.BomItemName;
                            bomEditor.PlannedQty = oEntity.PlannedQty;
                            bomEditor.Level = parseInt(oJSONEntityData.Level);
                            bomEditor.Sequence = parseInt(oJSONEntityData.Sequence);
                            bomEditor.WeightByWeight = oEntity.WeightByWeight;
                            bomEditor.ModificationAllowed = oEntity.ModificationAllowed;
                            bomEditor.DeletionAllowed = oEntity.DeletionAllowed;
                            bomEditor.Classification = oJSONEntityData.Classification;
                            bomEditor.OverAge = oJSONEntityData.OverAge;
                            bomEditor.BomKey = oEntity.BomKey
                            bomEditor.PartKey = oEntity.PartKey
                            bomEditor.Status = "REPLACE_INITIATED";
                            bomEditor.Action_Requested = "REQUESTED_FOR_CHANGES";
                            bomEditor.RequestedTime = new Date();
                            bomEditor.RequestedBy = oJSONEntityData.SessionUser;
                            bomEditor.Comments = oJSONEntityData.Comments;
                            bomEditor.ChangeQuantity = parseFloat(oJSONEntityData.PlannedQty);
                            bomEditor.ActionCompleted = "FALSE";
                            var bomEditorEntity = new BomEditorObject(bomEditor)
                            bomEditorEntity.$save();
                            $.response.status = $.net.http.OK;
                            $.response.setBody(JSON.stringify("Object Modified Sucessfully"));
                        } else {
                            $.response.status = $.net.http.CREATED;
                            $.response.setBody(JSON.stringify("No Changes to Modifiy==> " + getEntityKey(keyData)
                                
                            ));
                        }
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("This Object used in Shopfloor and Modification Restricted.==> " + getEntityKey(keyData)
                           
                        ));
                    }
                } else {
                    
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