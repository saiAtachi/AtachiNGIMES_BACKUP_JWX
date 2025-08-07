function logModelTransaction1(actionName, oJSONEntityData, changeDesc, entityName, entityKey, sessionUser) {
    var oJSONTranData = {};
    oJSONTranData.MethodName = actionName;
    oJSONTranData.TransactionName = actionName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.InputParameters = JSON.stringify(oJSONEntityData);
    oJSONTranData.ChangedBy = sessionUser;
    oJSONTranData.ChangeDescription = changeDesc;
    oJSONTranData.EntityName = entityName;
    oJSONTranData.EntityKey = entityKey;
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}

function compareJSONObjects(obj1, obj2) {
    var result = "";
    for (var key1 in obj1) {
        for (var key2 in obj2) {
            if (key1 === key2) {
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
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var ModelTransaction = "";
var BmrObject = "";
var BmrItemObject = "";
var BmrEditorObject = "";
var AttributeSetObject = "";
var schemaName = "";
var cdsName = "";
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var sessionUser = oJSONEntityData.SessionUser;
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        ModelTransaction = XSDS.$importEntity(schemaName, cdsName + "ModelTransaction", {
            TransactionId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::modelTransactionId\""
            }
        });
        BmrObject = XSDS.$importEntity(schemaName, cdsName + "Bmr");
        BmrItemObject = XSDS.$importEntity(schemaName, cdsName + "BmrItem");
        BmrEditorObject = XSDS.$importEntity(schemaName, cdsName + "BmrEditor", {
            BmrEditorKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::BmrItemId1\""
            }
        });
        AttributeSetObject = XSDS.$importEntity(schemaName, cdsName + "AttributeSet");
        if (oJSONEntityData.Cmd == 'CreateBmr') {
            var bmrItemEntity = BmrItemObject.$findAll({
                BmrName: {
                    BmrName: oJSONEntityData.BmrName
                }
            });
            if (bmrItemEntity != null && bmrItemEntity != undefined) {
                for (var i = 0; i < bmrItemEntity.length; i++) {
                    var bmrEditor = {};
                    bmrEditor.BmrItemName = bmrItemEntity[i].BmrItemName;
                    bmrEditor.OperationName = bmrItemEntity[i].OperationName;
                    bmrEditor.WorkInstructionName1 = bmrItemEntity[i].WorkInstructionName1;
                    bmrEditor.WorkInstructionName2 = bmrItemEntity[i].WorkInstructionName2;
                    bmrEditor.EquipmentName1 = bmrItemEntity[i].EquipmentName1;
                    bmrEditor.EquipmentName2 = bmrItemEntity[i].EquipmentName2;
                    bmrEditor.DCSName1 = bmrItemEntity[i].DCSName1
                    bmrEditor.DCSName2 = bmrItemEntity[i].DCSName2
                    bmrEditor.LCC1 = bmrItemEntity[i].LCC1;
                    bmrEditor.LCC2 = bmrItemEntity[i].LCC2;
                    bmrEditor.LCC3 = bmrItemEntity[i].LCC3;
                    bmrEditor.YCR1 = bmrItemEntity[i].YCR1;
                    bmrEditor.YCR2 = bmrItemEntity[i].YCR2;
                    bmrEditor.YCR3 = bmrItemEntity[i].YCR3;
                    bmrEditor.PDS1 = bmrItemEntity[i].PDS1;
                    bmrEditor.PDS2 = bmrItemEntity[i].PDS2;
                    bmrEditor.PDS3 = bmrItemEntity[i].PDS3;
                    bmrEditor.FileName = bmrItemEntity[i].FileName;
                    bmrEditor.FileData = bmrItemEntity[i].FileData;
                    bmrEditor.FileType = bmrItemEntity[i].FileType;
                    bmrEditor.FileType1 = bmrItemEntity[i].FileType1;
                    bmrEditor.FileName1 = bmrItemEntity[i].FileName1;
                    bmrEditor.FileData1 = bmrItemEntity[i].FileData1;
                    bmrEditor.BmrName = BmrObject.$get({
                        BmrName: bmrItemEntity[i].BmrName.BmrName
                    });
                    bmrEditor.Status = "Active";
                    bmrEditor.Action_Requested = "CREATED";
                    bmrEditor.RequestedBy = sessionUser;
                    bmrEditor.ActionCompleted = "TRUE";
                    var bmrEditorEntity = new BmrEditorObject(bmrEditor)
                    bmrEditorEntity.$save();
                    $.response.status = $.net.http.OK;
                    $.response.setBody(response + JSON.stringify("Bmr Item Created Succesfully"));
                }
            }
        } else if (oJSONEntityData.Cmd == 'SaveAs') {
            var sEntityName = "Bmr";
            var keyData = oJSONEntityData.KeyData;
            var prevData = oJSONEntityData.PrevKey;
            /*var partValue 	  	= keyData.split("__");
			var partValuePrev 	= prevData.split("__");*/
            var currentoEntity = BmrObject.$get({
                BmrName: keyData
            });
            if (currentoEntity === null) {
                var oEntity = BmrObject.$get({
                    BmrName: prevData
                });
                if (oEntity !== null) {
                    var bmrEntity = {}
                    bmrEntity.BmrName = keyData;
                    bmrEntity.WorkFlowName = oEntity.WorkFlowName;
                    bmrEntity.ModificationAllowed = "TRUE";
                    bmrEntity.DeletionAllowed = "TRUE";
                    var newentity = new BmrObject(bmrEntity);
                    var attributSetObject = AttributeSetObject.$find({
                        EntityName: sEntityName,
                        EntityKey: prevData
                    });
                    if (attributSetObject != null) {
                        var newattributSetObject = AttributeSetObject.$get({
                            EntityName: sEntityName,
                            EntityKey: keyData
                        });
                        if (newattributSetObject != null) {
                            newattributSetObject.$discard();
                            attributSetObject.EntityKey = keyData;
                            attributSetObject.EntityName = sEntityName;
                            var newattributSetObject = new AttributeSetObject(attributSetObject);
                            newattributSetObject.$save();
                            newentity.AttributeSetColumn = newattributSetObject;
                        } else {
                            attributSetObject.EntityKey = keyData;
                            attributSetObject.EntityName = sEntityName;
                            var newattributSetObject = new AttributeSetObject(attributSetObject);
                            newattributSetObject.$save();
                            newentity.AttributeSetColumn = newattributSetObject;
                        }
                    }
                    var oModelTran = logModelTransaction1("SAVEAS", "OBJECTCREATEDFROM" + keyData, sEntityName, keyData, sessionUser);
                    newentity.ModelTransactions = oModelTran;
                    newentity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Object Created Successfully"));
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody(JSON.stringify("Not Exist"));
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(JSON.stringify("Entity Value Already Exist"));
            }
        } else if (oJSONEntityData.Cmd == 'Create') {
            try {
                var keyData = viewData.KeyData;
                var sEntityName = viewData.EntityName;
                if (BmrItemObject != null && BmrItemObject != undefined) {
                    var oEntity = BmrItemObject.$get(keyData);
                    var oEntityCompare = oEntity;
                    if (oEntity == null) {
                        var oModelTran = logModelTransaction("CREATE", "", sEntityName, keyData, sessionUser);
                        oJSONEntityData.ModelTransactions = oModelTran;
                        oJSONEntityData.ModificationAllowed = "TRUE";
                        oJSONEntityData.DeletionAllowed = "TRUE";
                        oJSONEntityData.BmrName = BmrObject.$get({
                            BmrName: oJSONEntityData.BmrName
                        });
                        oEntity = new BmrItemObject(oJSONEntityData);
                        oEntity.$save();
                        oJSONEntityData.Status = "Active";
                        oJSONEntityData.Action_Requested = "CREATED";
                        oJSONEntityData.RequestedTime = new Date();
                        oJSONEntityData.RequestedBy = sessionUser;
                        oJSONEntityData.ActionCompleted = "FALSE";
                        var bmrEdiEntity = new BmrEditorObject(oJSONEntityData);
                        bmrEdiEntity.$save();
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("Object Created Successfully==> ", oModelTran));
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("Object Already Exists==> "));
                    }
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("Invalid Entity Name");
                }
            } catch (exception) {
                responseBody = responseBody + exception.message;
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
            }
        } else if (oJSONEntityData.Cmd == 'Replace') {
            try {
                var keyData = viewData.KeyData;
                var sEntityName = "BmrItem";
                if (BmrItemObject != null && BmrItemObject != undefined) {
                    var oEntity = BmrItemObject.$get(keyData);
                    var oEntityCompare = oEntity;
                    if (oEntity != null) {
                        if (oEntity.ModificationAllowed !== "FALSE") {
                            var temp = BmrObject.$get({
                                BmrName: oJSONEntityData.BmrName
                            });
                            oJSONEntityData.BmrName = temp;
                            var changes = compareJSONObjects(oJSONEntityData, oEntityCompare);
                            if (changes !== "") {
                                var bmrItemOtherEntity = BmrEditorObject.$find({
                                    BmrItemName: oEntity.BmrItemName,
                                    Status: "Active"
                                });
                                if (bmrItemOtherEntity != null && bmrItemOtherEntity != undefined) {
                                    bmrItemOtherEntity.Status = "Obsolete";
                                    bmrItemOtherEntity.$save();
                                }
                                //logModelTransaction("REPLACE_INITIATED","",sEntityName, keyData, sessionUser);
                                oJSONEntityData.BmrName = temp;
                                oJSONEntityData.Status = "Active";
                                oJSONEntityData.Action_Requested = "REQUESTED_FOR_CHANGES";
                                oJSONEntityData.RequestedTime = new Date();
                                oJSONEntityData.RequestedBy = sessionUser;
                                oJSONEntityData.ActionCompleted = "FALSE";
                                var bmrEdiEntity = new BmrEditorObject(oJSONEntityData);
                                bmrEdiEntity.$save();
                                var oModelTran = logModelTransaction("REPLACE_INITIATED", "", "BmrItem", keyData, sessionUser);
                                oEntity.ModelTransactions = oModelTran;
                                oEntity.$save();
                                $.response.status = $.net.http.CREATED;
                                $.response.setBody(JSON.stringify("Replace Initiated Successfully==> "));
                            } else {
                                $.response.status = $.net.http.CREATED;
                                $.response.setBody(JSON.stringify("No Changes to Modifiy==> " + getEntityKey(keyData)));
                            }
                        } else {
                            $.response.status = $.net.http.CREATED;
                            $.response.setBody(JSON.stringify("This Object used in Shopfloor and Modification Restricted.==> "));
                        }
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("No Object Exists==> "));
                    }
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("Invalid Entity Name");
                }
            } catch (exception) {
                responseBody = responseBody + exception.message;
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
            }
        } else if (oJSONEntityData.Cmd == 'Remove') {
            try {
                var keyData = viewData.KeyData;
                var sEntityName = "BmrItem";
                if (BmrItemObject != null && BmrItemObject != undefined) {
                    var oEntity = BmrItemObject.$get(keyData);
                    var oEntityCompare = oEntity;
                    if (oEntity != null) {
                        var bmrItemOtherEntity = BmrEditorObject.$find({
                            BmrItemName: oEntity.BmrItemName,
                            Status: "Active"
                        });
                        if (bmrItemOtherEntity != null && bmrItemOtherEntity != undefined) {
                            bmrItemOtherEntity.Status = "Obsolete";
                            bmrItemOtherEntity.$save();
                        }
                        var bmrEditor = {};
                        bmrEditor.BmrItemName = oEntity.BmrItemName;
                        bmrEditor.BmrName = BmrObject.$get({
                            BmrName: oEntity.BmrName.BmrName
                        });
                        bmrEditor.OperationName = oEntity.OperationName;
                        bmrEditor.WorkInstructionName1 = oEntity.WorkInstructionName1;
                        bmrEditor.WorkInstructionName2 = oEntity.WorkInstructionName2;
                        bmrEditor.EquipmentName1 = oEntity.EquipmentName1;
                        bmrEditor.EquipmentName2 = oEntity.EquipmentName2;
                        bmrEditor.DCSName1 = oEntity.DCSName1
                        bmrEditor.DCSName2 = oEntity.DCSName2
                        bmrEditor.LCC1 = oEntity.LCC1;
                        bmrEditor.LCC2 = oEntity.LCC2;
                        bmrEditor.LCC3 = oEntity.LCC3;
                        bmrEditor.YCR1 = oEntity.YCR1;
                        bmrEditor.YCR2 = oEntity.YCR2;
                        bmrEditor.YCR3 = oEntity.YCR3;
                        bmrEditor.PDS1 = oEntity.PDS1;
                        bmrEditor.PDS2 = oEntity.PDS2;
                        bmrEditor.PDS3 = oEntity.PDS3;
                        bmrEditor.FileName = oEntity.FileName;
                        bmrEditor.FileData = oEntity.FileData;
                        bmrEditor.FileType = oEntity.FileType;
                        bmrEditor.FileType1 = oEntity.FileType1;
                        bmrEditor.FileName1 = oEntity.FileName1;
                        bmrEditor.FileData1 = oEntity.FileData1;
                        bmrEditor.Status = "Active";
                        bmrEditor.Action_Requested = "REQUESTED_FOR_DELETION";
                        bmrEditor.RequestedTime = new Date();
                        bmrEditor.RequestedBy = sessionUser;
                        bmrEditor.ActionCompleted = "FALSE";
                        var bmrEditorValue = new BmrEditorObject(bmrEditor)
                        bmrEditorValue.$save();
                        var oModelTran = logModelTransaction("DELETE_INITIATED", "", "BmrItem", keyData, sessionUser);
                        oEntity.ModelTransactions = oModelTran;
                        oEntity.$save();
                        $.response.status = $.net.http.OK;
                        $.response.setBody(JSON.stringify("--Bmr Delete Initiated:"));
                    }
                } else {
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("No Object Exists==> "));
                }
            } catch (exception) {
                responseBody = responseBody + exception.message;
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody(responseBody);
            }
        } else if (oJSONEntityData.Cmd == 'REQUESTED_FOR_CHANGES') {
            var viewData = JSON.parse(body.asString());
            var oJSONEntityData = viewData.JSONEntityData;
            var keyData = viewData.KeyData;
            var bmrEditorEntity = BmrEditorObject.$find({
                BmrEditorKey: oJSONEntityData.BmrEditorKey,
                Status: "Active"
            });
            if (bmrEditorEntity != null && bmrEditorEntity != undefined) {
                var bmrItemEntity = BmrItemObject.$find({
                    BmrItemName: bmrEditorEntity.BmrItemName
                });
                if (bmrItemEntity != null && bmrItemEntity != undefined) {
                    bmrItemEntity.BmrItemName = bmrEditorEntity.BmrItemName;
                    bmrItemEntity.BmrName = BmrObject.$get({
                        BmrName: bmrItemEntity.BmrName.BmrName
                    });
                    bmrItemEntity.OperationName = bmrEditorEntity.OperationName;
                    bmrItemEntity.WorkInstructionName1 = bmrEditorEntity.WorkInstructionName1;
                    bmrItemEntity.WorkInstructionName2 = bmrEditorEntity.WorkInstructionName2;
                    bmrItemEntity.EquipmentName1 = bmrEditorEntity.EquipmentName1;
                    bmrItemEntity.EquipmentName2 = bmrEditorEntity.EquipmentName2;
                    bmrItemEntity.DCSName1 = bmrEditorEntity.DCSName1
                    bmrItemEntity.DCSName2 = bmrEditorEntity.DCSName2
                    bmrItemEntity.LCC1 = bmrEditorEntity.LCC1;
                    bmrItemEntity.LCC2 = bmrEditorEntity.LCC2;
                    bmrItemEntity.LCC3 = bmrEditorEntity.LCC3;
                    bmrItemEntity.YCR1 = bmrEditorEntity.YCR1;
                    bmrItemEntity.YCR2 = bmrEditorEntity.YCR2;
                    bmrItemEntity.YCR3 = bmrEditorEntity.YCR3;
                    bmrItemEntity.PDS1 = bmrEditorEntity.PDS1;
                    bmrItemEntity.PDS2 = bmrEditorEntity.PDS2;
                    bmrItemEntity.PDS3 = bmrEditorEntity.PDS3;
                    bmrItemEntity.FileName = bmrEditorEntity.FileName;
                    bmrItemEntity.FileData = bmrEditorEntity.FileData;
                    bmrItemEntity.FileType = bmrEditorEntity.FileType;
                    bmrItemEntity.FileType1 = bmrEditorEntity.FileType1;
                    bmrItemEntity.FileName1 = bmrEditorEntity.FileName1;
                    bmrItemEntity.FileData1 = bmrEditorEntity.FileData1;
                    bmrItemEntity.ModificationAllowed = bmrEditorEntity.ModificationAllowed;
                    bmrItemEntity.DeletionAllowed = bmrEditorEntity.DeletionAllowed;
                    var oModelTran = logModelTransaction("UPDATE", "", "BmrItem", keyData, sessionUser);
                    bmrItemEntity.ModelTransactions = oModelTran;
                    bmrItemEntity.$save();
                    var bmrItemEntity1 = {};
                    bmrItemEntity1.BmrItemName = bmrEditorEntity.BmrItemName;
                    bmrItemEntity1.BmrName = BmrObject.$get({
                        BmrName: bmrEditorEntity.BmrName.BmrName
                    });
                    bmrItemEntity1.OperationName = bmrEditorEntity.OperationName;
                    bmrItemEntity1.WorkInstructionName1 = bmrEditorEntity.WorkInstructionName1;
                    bmrItemEntity1.WorkInstructionName2 = bmrEditorEntity.WorkInstructionName2;
                    bmrItemEntity1.EquipmentName1 = bmrEditorEntity.EquipmentName1;
                    bmrItemEntity1.EquipmentName2 = bmrEditorEntity.EquipmentName2;
                    bmrItemEntity1.DCSName1 = bmrEditorEntity.DCSName1
                    bmrItemEntity1.DCSName2 = bmrEditorEntity.DCSName2
                    bmrItemEntity1.LCC1 = bmrEditorEntity.LCC1;
                    bmrItemEntity1.LCC2 = bmrEditorEntity.LCC2;
                    bmrItemEntity1.LCC3 = bmrEditorEntity.LCC3;
                    bmrItemEntity1.YCR1 = bmrEditorEntity.YCR1;
                    bmrItemEntity1.YCR2 = bmrEditorEntity.YCR2;
                    bmrItemEntity1.YCR3 = bmrEditorEntity.YCR3;
                    bmrItemEntity1.PDS1 = bmrEditorEntity.PDS1;
                    bmrItemEntity1.PDS2 = bmrEditorEntity.PDS2;
                    bmrItemEntity1.PDS3 = bmrEditorEntity.PDS3;
                    bmrItemEntity1.FileName = bmrEditorEntity.FileName;
                    bmrItemEntity1.FileData = bmrEditorEntity.FileData;
                    bmrItemEntity1.FileType = bmrEditorEntity.FileType;
                    bmrItemEntity1.FileType1 = bmrEditorEntity.FileType1;
                    bmrItemEntity1.FileName1 = bmrEditorEntity.FileName1;
                    bmrItemEntity1.FileData1 = bmrEditorEntity.FileData1;
                    bmrItemEntity1.Action_Requested = bmrEditorEntity.Action_Requested;
                    bmrItemEntity1.RequestedTime = bmrEditorEntity.RequestedTime;
                    bmrItemEntity1.RequestedBy = bmrEditorEntity.RequestedBy;
                    bmrItemEntity1.Status = "Active";
                    bmrItemEntity1.ActionCompleted = "TRUE";
                    bmrItemEntity1.ActionUser = sessionUser;
                    bmrItemEntity1.ActionCompletedTime = new Date();
                    bmrEditorEntity.Status = "Obsolete";
                    bmrEditorEntity.ActionCompleted = "TRUE";
                    bmrEditorEntity.ActionUser = sessionUser;
                    bmrEditorEntity.ActionCompletedTime = new Date();
                    bmrEditorEntity.$save();
                    var bmrEditorEntity1 = new BmrEditorObject(bmrItemEntity1);
                    bmrEditorEntity1.$save();
                    // var oModelTran 					= logModelTransaction1("DELETE", keyData,"","BmrItem", keyData, sessionUser);
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify("--Bmr Item Replaced Successfully:" + bmrEditorEntity.BmrItemName));
                } else {
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("No Object Exists==> "));
                }
            } else {
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Please Correct The Inputs==> "));
            }
        } else if (oJSONEntityData.Cmd == 'Comments') {
            var viewData = JSON.parse(body.asString());
            var oJSONEntityData = viewData.JSONEntityData;
            var bmrEditorEntity = BmrEditorObject.$find({
                BmrEditorKey: oJSONEntityData.BmrEditorKey
            });
            if (bmrEditorEntity != null && bmrEditorEntity != undefined) {
                //bmrEditorEntity.ActionCompleted      = "TRUE";
                bmrEditorEntity.ActionUser = oJSONEntityData.SessionUser;
                bmrEditorEntity.Comments = oJSONEntityData.Comments;
                bmrEditorEntity.ActionCompletedTime = new Date();
                bmrEditorEntity.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("--Bmr Item Replaced Successfully:" + bmrEditorEntity.BmrItemName));
            }
        } else if (oJSONEntityData.Cmd == 'REQUESTED_FOR_DELETION') {
            var viewData = JSON.parse(body.asString());
            var oJSONEntityData = viewData.JSONEntityData;
            var bmrEditorEntity = BmrEditorObject.$find({
                BmrEditorKey: oJSONEntityData.BmrEditorKey,
                Status: "Active"
            });
            if (bmrEditorEntity != null && bmrEditorEntity != undefined) {
                var bmrItemEntity = BmrItemObject.$find({
                    BmrItemName: bmrEditorEntity.BmrItemName
                });
                if (bmrItemEntity != null && bmrItemEntity != undefined) {
                    //  var bmrEditorEntity1     			 = new BmrEditorObject(bmrEditorEntity);
                    // bmrEditorEntity1.BmrName              = BmrEditorObject.$find({BmrName:bmrEditorEntity.BmrName.BmrName})
                    /* bmrEditorEntity1.Status               = "DELETED";
                     bmrEditorEntity1.ActionCompleted      = "TRUE";
                     bmrEditorEntity1.ActionUser           = sessionUser;
                     bmrEditorEntity1.ActionCompletedTime  = new Date();
                     bmrEditorEntity1.$save();*/
                    bmrItemEntity.$discard();
                    bmrEditorEntity.Status = "Obsolete";
                    bmrEditorEntity.ActionCompleted = "TRUE";
                    bmrEditorEntity.ActionUser = oJSONEntityData.SessionUser;
                    bmrEditorEntity.ActionCompletedTime = new Date();
                    bmrEditorEntity.$save();
                    var bmrItemEntity1 = {};
                    bmrItemEntity1.BmrItemName = bmrEditorEntity.BmrItemName;
                    bmrItemEntity1.BmrName = BmrObject.$get({
                        BmrName: bmrEditorEntity.BmrName.BmrName
                    });
                    bmrItemEntity1.WorkInstructionName1 = bmrEditorEntity.WorkInstructionName1;
                    bmrItemEntity1.WorkInstructionName2 = bmrEditorEntity.WorkInstructionName2;
                    bmrItemEntity1.EquipmentName1 = bmrEditorEntity.EquipmentName1;
                    bmrItemEntity1.EquipmentName2 = bmrEditorEntity.EquipmentName2;
                    bmrItemEntity1.DCSName1 = bmrEditorEntity.DCSName1
                    bmrItemEntity1.DCSName2 = bmrEditorEntity.DCSName2
                    bmrItemEntity1.LCC1 = bmrEditorEntity.LCC1;
                    bmrItemEntity1.LCC2 = bmrEditorEntity.LCC2;
                    bmrItemEntity1.LCC3 = bmrEditorEntity.LCC3;
                    bmrItemEntity1.YCR1 = bmrEditorEntity.YCR1;
                    bmrItemEntity1.YCR2 = bmrEditorEntity.YCR2;
                    bmrItemEntity1.YCR3 = bmrEditorEntity.YCR3;
                    bmrItemEntity1.PDS1 = bmrEditorEntity.PDS1;
                    bmrItemEntity1.PDS2 = bmrEditorEntity.PDS2;
                    bmrItemEntity1.PDS3 = bmrEditorEntity.PDS3;
                    bmrItemEntity1.FileName = bmrEditorEntity.FileName;
                    bmrItemEntity1.FileData = bmrEditorEntity.FileData;
                    bmrItemEntity1.FileType = bmrEditorEntity.FileType;
                    bmrItemEntity1.FileType1 = bmrEditorEntity.FileType1;
                    bmrItemEntity1.FileName1 = bmrEditorEntity.FileName1;
                    bmrItemEntity1.FileData1 = bmrEditorEntity.FileData1;
                    bmrItemEntity1.Action_Requested = bmrEditorEntity.Action_Requested;
                    bmrItemEntity1.RequestedTime = bmrEditorEntity.RequestedTime;
                    bmrItemEntity1.RequestedBy = bmrEditorEntity.RequestedBy;
                    bmrItemEntity1.Status = "DELETED";
                    bmrItemEntity1.ActionCompleted = "TRUE";
                    bmrItemEntity1.ActionUser = sessionUser;
                    bmrItemEntity1.ActionCompletedTime = new Date();
                    var bmrEditorEntity1 = new BmrEditorObject(bmrItemEntity1);
                    bmrEditorEntity1.$save();
                    var oModelTran = logModelTransaction1("DELETE", bmrEditorEntity.BmrItemName, "", "BmrItem", bmrEditorEntity.BmrItemName, sessionUser);
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify("--Bmr Item Replaced Successfully:" + bmrEditorEntity.BmrItemName));
                }
            }
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody + response);
    }
} catch (exception) {
    responseBody = responseBody + exception.message + response;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody + response);
} finally {}