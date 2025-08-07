function logModelTransaction(actionName, oJSONEntityData, changeDesc, entityName, entityKey, sessionUser) {
    var oJSONTranData = {};
    oJSONTranData.MethodName = actionName;
    oJSONTranData.TransactionName = actionName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.InputParameters = JSON.stringify(oJSONEntityData);
    oJSONTranData.ChangedBy = sessionUser;
    oJSONTranData.ChangeDescription = changeDesc;
    oJSONTranData.EntityName = entityName;
    oJSONTranData.EntityKey = entityKey;
    var ModelTransaction = XSDS.$importEntity(schemaName, schemaName + ".ModelTransaction", {
        TransactionId: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::modelTransactionId\""
        }
    });
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var BomObject = XSDS.$importEntity(schemaName, cdsName + "Bom");
        var BomItemObject = XSDS.$importEntity(schemaName, cdsName + "BomItem");
        var BomEditorObject = XSDS.$importEntity(schemaName, cdsName + "BomEditor", {
            BomEditorKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::BomItemId\""
            }
        });
        var PartObject = XSDS.$importEntity(schemaName, cdsName + "Part");
        var AttributeSetObject = XSDS.$importEntity(schemaName, cdsName + "AttributeSet");
        if (oJSONEntityData.Cmd == 'CreateBom') {
            var bomItemEntity = BomItemObject.$findAll({
                BomKey: {
                    BomName: oJSONEntityData.BomName,
                    BomRevision: oJSONEntityData.BomRevision
                }
            });
            if (bomItemEntity != null && bomItemEntity != undefined) {
                for (var i = 0; i < bomItemEntity.length; i++) {
                    var bomEditor = {}
                    bomEditor.BomItemName = bomItemEntity[i].BomItemName;
                    bomEditor.PlannedQty = bomItemEntity[i].PlannedQty;
                    bomEditor.Level = bomItemEntity[i].Level;
                    bomEditor.Sequence = bomItemEntity[i].Sequence;
                    bomEditor.WeightByWeight = bomItemEntity[i].WeightByWeight;
                    bomEditor.ModificationAllowed = bomItemEntity[i].ModificationAllowed;
                    bomEditor.DeletionAllowed = bomItemEntity[i].DeletionAllowed;
                    bomEditor.Classification = bomItemEntity[i].Classification;
                    bomEditor.OverAge = bomItemEntity[i].OverAge;
                    bomEditor.BomKey = BomObject.$get({
                        BomName: bomItemEntity[i].BomKey.BomName,
                        BomRevision: bomItemEntity[i].BomKey.BomRevision
                    });
                    bomEditor.PartKey = PartObject.$get({
                        PartName: bomItemEntity[i].PartKey.PartName,
                        PartRevision: bomItemEntity[i].PartKey.PartRevision
                    });
                    bomEditor.Status = "ISSUED";
                    var bomEditorEntity = new BomEditorObject(bomEditor)
                    bomEditorEntity.$save();
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify("--Bom Item Created:" + viewData.BomName));
                }
            }
        } else if (oJSONEntityData.Cmd == 'SaveAs') {
            /*jsonData.PrevKey 		 = partDropBox.getValue();
			jsonData.SessionUser   = sessionUserId;
			jsonData.Cmd           = 'SaveAs';
			jsonData.KeyData       = itemNameTF.getValue()+"__"+ itemRevisionTF.getValue();
*/
            //  viewFilterData = keyData.BomName;
            var sEntityName = "Bom";
            var keyData = oJSONEntityData.KeyData;
            var prevData = oJSONEntityData.PrevKey;
            var partValue = keyData.split("__");
            var partValuePrev = prevData.split("__");
            var sessionUser = oJSONEntityData.SessionUser;
            var currentoEntity = BomObject.$get({
                BomName: partValue[0],
                BomRevision: parseInt(partValue[1])
            });
            if (currentoEntity === null) {
                var oEntity = BomObject.$get({
                    BomName: partValuePrev[0],
                    BomRevision: parseInt(partValuePrev[1])
                });
                if (oEntity !== null) {
                    /*oEntity.BomName      	= partValue[0];
						oEntity.BomRevision  	= parseInt(partValue[1]);
						*/
                    var bomEntity = {}
                    bomEntity.BomName = partValue[0];
                    bomEntity.BomRevision = parseInt(partValue[1]);
                    bomEntity.Source = oEntity.Source;
                    bomEntity.BatchQuantity = oEntity.BatchQuantity;
                    bomEntity.UOM = oEntity.UOM;
                    bomEntity.BatchSize = oEntity.BatchSize;
                    bomEntity.BatchSizeUOM = oEntity.BatchSizeUOM;
                    bomEntity.ModificationAllowed = "TRUE";
                    bomEntity.DeletionAllowed = "TRUE";
                    bomEntity.Locked = "FALSE";
                    var newentity = new BomObject(bomEntity);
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
                    var oModelTran = logModelTransaction("SAVEAS", "OBJECTCREATEDFROM" + keyData, "", sEntityName, keyData, sessionUser);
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
        } else if (oJSONEntityData.Cmd == 'Replace') {
            var bomItemEntity = BomItemObject.$find({
                BomKey: {
                    BomName: oJSONEntityData.BomName,
                    BomRevision: parseInt(oJSONEntityData.BomRevision)
                },
                BomItemName: oJSONEntityData.BomItem
            });
            if (bomItemEntity != null && bomItemEntity != undefined) {
                /*	
	            element BomKey             : Association to Bom;
	            element PartKey            : Association to Part;
	            element Status             : String(32);
	            element Action_Requested   : String(32);
	            element RequestedTime      : UTCTimestamp;
	            element RequestedBy        : String(32);
	            element Comments           : String(500);
	            element ActionCompleted    : BooleanString;
	            element ActionUser         : String(32);
	            element ActionCompletedTime: UTCTimestamp;
	            element ChangeQuantity     : Decimal(10, 3);*/
                var bomEditor = {}
                bomEditor.BomItemName = oJSONEntityData.BomItem;
                bomEditor.PlannedQty = bomItemEntity.PlannedQty;
                bomEditor.Level = parseInt(oJSONEntityData.Level);
                bomEditor.Sequence = parseInt(oJSONEntityData.Sequence);
                bomEditor.WeightByWeight = bomItemEntity.WeightByWeight;
                bomEditor.ModificationAllowed = bomItemEntity.ModificationAllowed;
                bomEditor.DeletionAllowed = bomItemEntity.DeletionAllowed;
                bomEditor.Classification = oJSONEntityData.Classification;
                bomEditor.OverAge = oJSONEntityData.OverAge;
                bomEditor.BomKey = BomObject.$get({
                    BomName: oJSONEntityData.BomName,
                    BomRevision: parseInt(oJSONEntityData.BomRevision)
                });
                bomEditor.PartKey = PartObject.$get({
                    PartName: oJSONEntityData.PartName,
                    PartRevision: parseInt(oJSONEntityData.PartRevision)
                });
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
                $.response.setBody(JSON.stringify("--Bom Editor Created:"));
            }
        } else if (oJSONEntityData.Cmd == 'Remove') {
            var viewData = JSON.parse(body.asString());
            var oJSONEntityData = viewData.JSONEntityData;
            var bomItemEntity = BomItemObject.$find({
                BomKey: {
                    BomName: oJSONEntityData.BomName,
                    BomRevision: parseInt(oJSONEntityData.BomRevision)
                },
                BomItemName: oJSONEntityData.BomItem
            });
            if (bomItemEntity != null && bomItemEntity != undefined) {
                var bomEditor = {}
                bomEditor.BomItemName = bomItemEntity.BomItemName;
                bomEditor.PlannedQty = bomItemEntity.PlannedQty;
                bomEditor.Level = bomItemEntity.Level;
                bomEditor.Sequence = bomItemEntity.Sequence;
                bomEditor.WeightByWeight = bomItemEntity.WeightByWeight;
                bomEditor.ModificationAllowed = bomItemEntity.ModificationAllowed;
                bomEditor.DeletionAllowed = bomItemEntity.DeletionAllowed;
                bomEditor.Classification = bomItemEntity.Classification;
                bomEditor.OverAge = bomItemEntity.OverAge;
                bomEditor.BomKey = BomObject.$get({
                    BomName: bomItemEntity.BomKey.BomName,
                    BomRevision: bomItemEntity.BomKey.BomRevision
                });
                bomEditor.PartKey = PartObject.$get({
                    PartName: bomItemEntity.PartKey.PartName,
                    PartRevision: bomItemEntity.PartKey.PartRevision
                });
                bomEditor.Status = "DELETE_INITIATED";
                bomEditor.Action_Requested = "REQUESTED_ FOR_DELETION";
                bomEditor.RequestedTime = new Date();
                bomEditor.RequestedBy = oJSONEntityData.SessionUser;
                bomEditor.ActionCompleted = "FALSE";
                //bomEditor.Comments               = oJSONEntityData.Comments;
                //bomEditor.ChangeQuantity         = oJSONEntityData.PlannedQty;	        			   	
                var bomEditorEntity = new BomEditorObject(bomEditor)
                bomEditorEntity.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("--Bom Editor Created:" + bomEditor.BomItemName));
            }
        } else if (oJSONEntityData.Cmd == 'REPLACE_INITIATED') {
            var viewData = JSON.parse(body.asString());
            var oJSONEntityData = viewData.JSONEntityData;
            var bomEditorEntity = BomEditorObject.$find({
                BomEditorKey: oJSONEntityData.BomEditorKey
            });
            if (bomEditorEntity != null && bomEditorEntity != undefined) {
                var bomItemEntity = BomItemObject.$find({
                    BomItemName: bomEditorEntity.BomItemName
                });
                if (bomItemEntity != null && bomItemEntity != undefined) {
                    bomItemEntity.BomItemName = bomEditorEntity.BomItemName;
                    bomItemEntity.PlannedQty = bomEditorEntity.ChangeQuantity;
                    bomItemEntity.Sequence = bomEditorEntity.Sequence;
                    bomItemEntity.WeightByWeight = bomEditorEntity.WeightByWeight;
                    bomItemEntity.ModificationAllowed = bomEditorEntity.ModificationAllowed;
                    bomItemEntity.DeletionAllowed = bomEditorEntity.DeletionAllowed;
                    bomItemEntity.Classification = bomEditorEntity.Classification;
                    bomItemEntity.OverAge = bomEditorEntity.OverAge;
                    bomItemEntity.BomKey = BomObject.$get({
                        BomName: bomEditorEntity.BomKey.BomName,
                        BomRevision: bomEditorEntity.BomKey.BomRevision
                    });
                    bomItemEntity.PartKey = PartObject.$get({
                        PartName: bomEditorEntity.PartKey.PartName,
                        PartRevision: bomEditorEntity.PartKey.PartRevision
                    });
                    bomItemEntity.$save();
                    bomEditorEntity.ActionCompleted = "TRUE";
                    bomEditorEntity.ActionUser = oJSONEntityData.SessionUser;
                    bomEditorEntity.ActionCompletedTime = new Date();
                    bomEditorEntity.$save();
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify("--Bom Item Replaced Successfully:" + bomEditorEntity.BomItemName));
                }
            }
        } else if (oJSONEntityData.Cmd == 'Comments') {
            var viewData = JSON.parse(body.asString());
            var oJSONEntityData = viewData.JSONEntityData;
            var bomEditorEntity = BomEditorObject.$find({
                BomEditorKey: oJSONEntityData.BomEditorKey
            });
            if (bomEditorEntity != null && bomEditorEntity != undefined) {
                //bomEditorEntity.ActionCompleted      = "TRUE";
                bomEditorEntity.ActionUser = oJSONEntityData.SessionUser;
                bomEditorEntity.Comments = oJSONEntityData.Comments;
                bomEditorEntity.ActionCompletedTime = new Date();
                bomEditorEntity.$save();
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("--Bom Item Replaced Successfully:" + bomEditorEntity.BomItemName));
            }
        } else if (oJSONEntityData.Cmd == 'DELETE_INITIATED') {
            var viewData = JSON.parse(body.asString());
            var oJSONEntityData = viewData.JSONEntityData;
            var bomEditorEntity = BomEditorObject.$find({
                BomEditorKey: oJSONEntityData.BomEditorKey
            });
            if (bomEditorEntity != null && bomEditorEntity != undefined) {
                var bomItemEntity = BomItemObject.$find({
                    BomItemName: bomEditorEntity.BomItemName
                });
                if (bomItemEntity != null && bomItemEntity != undefined) {
                    bomItemEntity.$discard();
                    bomEditorEntity.ActionCompleted = "TRUE";
                    bomEditorEntity.ActionUser = oJSONEntityData.SessionUser;
                    bomEditorEntity.ActionCompletedTime = new Date();
                    bomEditorEntity.$save();
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify("--Bom Item Replaced Successfully:" + bomEditorEntity.BomItemName));
                }
            }
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}