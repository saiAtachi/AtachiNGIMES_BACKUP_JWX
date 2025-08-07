var schemaName = "";
var cdsName = "";

var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

function compareJSONObjects(obj1, obj2) {
        var result = "";
        for (var key in obj1) {
            if (obj2[key] != obj1[key]) result = result + key + ' modified from ' + obj2[key] + ' to ' + obj1[key] + ', ';
        }
        return result;
    }
function getEntityKey(obj1) {
        var result = "";
        for (var key in obj1) {
            if (result === "") result = result + obj1[key];
            else result = result + "__" + obj1[key];
        }
        return result;
    }
function logModelTransaction(actionName, oJSONEntityData, changeDesc, entityName, entityKey, sessionUser) {
        var oJSONTranData = {};
        oJSONTranData.MethodName = actionName;
        oJSONTranData.TransactionName = actionName;
        oJSONTranData.TransactionTime = new Date();
        oJSONTranData.InputParameters = JSON.stringify(oJSONEntityData);
        oJSONTranData.ChangedBy = sessionUser;
        oJSONTranData.ChangeDescription = changeDesc;
        oJSONTranData.EntityName = entityName;
        oJSONTranData.EntityKey = getEntityKey(entityKey);
        var ModelTransaction = XSDS.$importEntity(schemaName, cdsName+"ModelTransaction", {
            TransactionId: {
                $key:  "\"" + schemaName + "\".\"" + schemaName + ".sequence::modelTransactionId\""
            }
        });
        var modelTransObject = new ModelTransaction(oJSONTranData);
        modelTransObject.$save();
        return modelTransObject;
    }
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var keyData = viewData.KeyData;
        var sEntityName = viewData.EntityName;
        var oJSONEntityData = viewData.JSONEntityData;
        var DetailId = viewData.DetailId;
        var sessionUser = viewData.SessionUser;
        var importJobIdParam = viewData.importJobIdParam;
         schemaName = viewData.schemaName;
         cdsName = viewData.cdsName;
        var ImportDetailsObject = XSDS.$importEntity(schemaName, cdsName+"ImportDetails");
        var AttributeSetObject = XSDS.$importEntity(schemaName, cdsName+"AttributeSet");
        
        var entityKeys = getEntityKey(keyData);
        var oEntity = null;
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+ sEntityName, {}, {
                $schemaName: schemaName
            });
            responseBody = keyData;
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("keyData"));
            if (EntityObject !== undefined && EntityObject !== null) {
                var importType = null;
                responseBody = keyData;
                oEntity = EntityObject.$get(keyData);
                if (oEntity !== null) {
                    oEntity.$discard();
                    var oModelTran = logModelTransaction("Replaced", "Import_Object_Replaced" + sEntityName, "Replaced_Through_Import", sEntityName, keyData, sessionUser);
                    oJSONEntityData.ModelTransactions = oModelTran;
                    if (sEntityName === "BomItem") {
                        var PartObject = XSDS.$importEntity(schemaName, cdsName+"Part");
                        var BomObject = XSDS.$importEntity(schemaName, cdsName+"Bom");
                        var WorkflowStepObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowStep");
                        var WorkflowObject = XSDS.$importEntity(schemaName, cdsName+"Workflow");
                        if (oJSONEntityData.PartKey !== undefined) {
                            if ((oJSONEntityData.PartKey.PartName != null && oJSONEntityData.PartKey.PartName != undefined) && (oJSONEntityData.PartKey.PartRevision != null && oJSONEntityData.PartKey.PartRevision != undefined)) oJSONEntityData.PartKey = PartObject.$get({
                                PartName: oJSONEntityData.PartKey.PartName,
                                PartRevision: oJSONEntityData.PartKey.PartRevision
                            });
                        }
                        if (oJSONEntityData.AlternatePartKey !== undefined) {
                            if ((oJSONEntityData.AlternatePartKey.PartName != null && oJSONEntityData.AlternatePartKey.PartName != undefined) && (oJSONEntityData.AlternatePartKey.PartRevision != null && oJSONEntityData.AlternatePartKey.PartRevision != undefined)) oJSONEntityData.AlternatePartKey = PartObject.$get({
                                PartName: oJSONEntityData.AlternatePartKey.PartName,
                                PartRevision: oJSONEntityData.AlternatePartKey.PartRevision
                            });
                        }
                        if (oJSONEntityData.BomKey !== undefined) {
                            if ((oJSONEntityData.BomKey.BomName != undefined && oJSONEntityData.BomKey.BomName != null) && (oJSONEntityData.BomKey.BomRevision != null && oJSONEntityData.BomKey.BomRevision != undefined)) oJSONEntityData.BomKey = BomObject.$get({
                                BomName: oJSONEntityData.BomKey.BomName,
                                BomRevision: oJSONEntityData.BomKey.BomRevision
                            });
                        }
                        if (oJSONEntityData.WorkflowStepKey !== undefined) {
                            if (oJSONEntityData.WorkflowStepKey.WorkflowId != null && oJSONEntityData.WorkflowStepKey.WorkflowId != undefined) oJSONEntityData.WorkflowStepKey = WorkflowStepObject.$get({
                                WorkflowId: oJSONEntityData.WorkflowStepKey.WorkflowId
                            });
                        }
                        if (oJSONEntityData.WorkflowKey !== undefined) {
                            if (oJSONEntityData.WorkflowKey.WorkflowName != undefined) oJSONEntityData.WorkflowKey = WorkflowObject.$get({
                                WorkflowName: oJSONEntityData.WorkflowKey.WorkflowName
                            });
                        }
                    } else if (sEntityName === "ReasonCodes") {
                        var OperationObject = XSDS.$importEntity(schemaName, cdsName+"Operation");
                        if (oJSONEntityData.Operations !== undefined) {
                            if (oJSONEntityData.Operations.OperationName != null) oJSONEntityData.Operations = OperationObject.$get({
                                OperationName: oJSONEntityData.Operations.OperationName
                            });
                        }
                    } else if (sEntityName === "SamplingPlan") {
                        var EquipmentObject = XSDS.$importEntity(schemaName, cdsName+"Equipment");
                        var DataCollectionSetObject = XSDS.$importEntity(schemaName, cdsName+"DataCollectionSet");
                        if (oJSONEntityData.SamplingDCS !== undefined) {
                            if (oJSONEntityData.SamplingDCS.DcsName != null) oJSONEntityData.SamplingDCS = DataCollectionSetObject.$get({
                                DcsName: oJSONEntityData.SamplingDCS.DcsName
                            });
                        }
                        if (oJSONEntityData.EquipmentName !== undefined) {
                            if (oJSONEntityData.EquipmentName.EquipmentName != null) oJSONEntityData.EquipmentName = EquipmentObject.$get({
                                EquipmentName: oJSONEntityData.EquipmentName.EquipmentName
                            });
                        }
                    } else if (sEntityName === "EProcedure") {
                        var OperationObject = XSDS.$importEntity(schemaName, cdsName+"Operation");
                        if (oJSONEntityData.Operations !== undefined) {
                            if (oJSONEntityData.Operations.OperationName != null) oJSONEntityData.Operations = OperationObject.$get({
                                OperationName: oJSONEntityData.Operations.OperationName
                            });
                        }
                    } else if (sEntityName === "Part") {
                        var SpecificationObject = XSDS.$importEntity(schemaName, cdsName+"Specification");
                        if (oJSONEntityData.Specification !== undefined) {
                            if (oJSONEntityData.Specification.SpecificationName != null) oJSONEntityData.Specification = SpecificationObject.$get({
                                SpecificationName: oJSONEntityData.Specification.SpecificationName
                            });
                        }
                    }
                    var attributeObject = AttributeSetObject.$get({
                        EntityKey: entityKeys,
                        EntityName: sEntityName
                    });
                    if (attributeObject !== null && attributeObject !== undefined) oJSONEntityData.AttributeSetColumn = attributeObject;
                    else {
                        var newAttributSet = {};
                        newAttributSet.EntityKey = entityKeys;
                        newAttributSet.EntityName = sEntityName;
                        var newEntityAttributeSet = new AttributeSetObject(newAttributSet);
                        newEntityAttributeSet.$save();
                        oJSONEntityData.AttributeSetColumn = newEntityAttributeSet;
                    }
                    oJSONEntityData.DeletionAllowed = "TRUE";
                    oJSONEntityData.ModificationAllowed = "TRUE";
                    var newEntity = new EntityObject(oJSONEntityData);
                    newEntity.$save();
                    var importdetails = ImportDetailsObject.$get({
                        DetailId: parseInt(DetailId)
                    });
                    if (importdetails !== null) {
                        importdetails.ImportType = "REPLACED";
                        importdetails.$save();
                    }
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Selected Object Successfully Replaced"));
                } else {
                    $.response.status = $.net.http.BAD_REQUEST;
                    $.response.setBody("Invalid Entity Name1");
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name2");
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