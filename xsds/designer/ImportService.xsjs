var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var schemaName = "";
var cdsName = "";
var ImportHeaderObject = "";
var ModelTransaction = "";
var ImportDetailsObject = "";
var entity = "";
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var action = viewData.Action;
        var oJSONEntityData = null;
        ImportHeaderObject = XSDS.$importEntity(schemaName, cdsName + "ImportHeader", {
            ImportJobId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ImportId\""
            }
        });
        ModelTransaction = XSDS.$importEntity(schemaName, cdsName + "ModelTransaction", {
            TransactionId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::modelTransactionId\""
            }
        });
        var entityName = [];
        var entityvalue = {};
        entity = ["ApplicationUser", "Abbreviation", "Bom", "BomItem", "Bmr", "BmrItem", "Configuration", "Certification", "CheckList", "CheckListItems", "Formula", "Customer", "Manufacturer", "Supplier", "Transporter", "DataCollectionSet", "DataCollectionSetAttribute", "ProcessDataSet", "ProcessDataSetAttribute", "LineClearanceCheck", "LineClearanceCheckAttribute", "YCR", "YCRAttribute", "Email", "Equipment", "EquipmentCategory", "EProcedure", "Factory", "Groups", "Label", "Industry", "Operation", "PageDetails", "Part", "Pbom", "Project", "PbomItem", "PackingMaterial", "Prefix", "Privileges", "ProductionLine", "ReasonCodes", "Roles", "Rule", "WorkCenter", "WorkInstruction", "Workflow", "WorkflowDetails", "WorkflowStep", "UOM", "AttributeSet", "Specification", "SamplingPlan", "Shift", "OperationQC", "ProcessDataSetQC", "ProcessDataSetQCAttribute", "YCRQC", "YCRQCAttribute", "DesignerHierarchy"];
        for (var i = 0; i < entity.length; i++) {
            if (entity[i] === "WorkflowStep") {
                entityvalue[entity[i] + "Object"] = XSDS.$importEntity(schemaName, cdsName + "WorkflowStep", {
                    WorkflowId: {
                        $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::workflowStepId\""
                    }
                });
            } else {
                entityvalue[entity[i] + "Object"] = XSDS.$importEntity(schemaName, cdsName + entity[i], {}, {
                    $schemaName: schemaName
                });
            }
        }
        var ImportDetailsObject = XSDS.$importEntity(schemaName, cdsName + "ImportDetails", {
            DetailId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ImportDetailsId\""
            }
        });
        switch (action) {
            case "addImport":
                {
                    importData(viewData.allObjectsArray, viewData.UserId);
                    break;
                }
            case "updateImport":
                {
                    updateData(viewData);
                    break;
                }
            default:
                break;
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception1===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}

function addImportHeader(oJSONEntityData) {
    var entityObject = null;
    if (oJSONEntityData !== undefined && oJSONEntityData !== null && oJSONEntityData !== "") {
        if (ImportHeaderObject !== undefined && ImportHeaderObject !== null) {
            entityObject = new ImportHeaderObject(oJSONEntityData);
            entityObject.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(entityObject.ImportJobId);
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject);
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Key is null or empty=");
    }
    return entityObject.ImportJobId;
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
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}

function getEntityKey(data) {
    var resultArray = [];
    for (var index = 0; index < data.length; index++) {
        var result = "";
        for (var key in data[index]) {
            if (result === "") result = result + data[index][key];
            else result = result + "__" + data[index][key];
        }
        resultArray[index] = {
            BomId: result
        };
    }
    return resultArray;
}

function updateData(oJsonData) {
    var entityObject = ImportDetailsObject.$find({
        DetailId: oJsonData.DetailId
    });
    if (entityObject != null && entityObject != undefined) {
        entityObject.ImportType = oJsonData.Status;
        entityObject.$save();
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify(oJsonData.DetailId));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
}

function importData(data, sessionUserId) {
    var entityObj;
    var importDetailsJSONArray = [];
    var totalObjectCount = 0;
    var oJSONEntityData = {};
    oJSONEntityData.ImportJobStatus = 'STARTED';
    oJSONEntityData.TotalRecordsImported = totalObjectCount;
    oJSONEntityData.UserId = sessionUserId;
    oJSONEntityData.ImportStartTime = new Date().toLocaleDateString();
    var importJobId = addImportHeader(oJSONEntityData);
    for (var entityIndex = 0; entityIndex < data.d.length; entityIndex++) {
        var object;
        object = data.d[entityIndex].results;
        for (var objIndex = 0; objIndex < object.length; objIndex++) {
            var EntityObject = null;
            totalObjectCount++;
            entityObj = object[objIndex];
            var entityType = data.d[entityIndex].entityName;
            var createJSONData = {};
            switch (entityType) {
                case "ApplicationUser":
                    {
                        EntityObject = entityvalue.ApplicationUserObject;
                        createJSONData.entityKeys = entityObj.UserId;
                        createJSONData.KeyData = {
                            UserId: entityObj.UserId
                        };
                        break;
                    }
                case "Abbreviation":
                    {
                        EntityObject = entityvalue.AbbreviationObject;
                        createJSONData.entityKeys = entityObj.AbbreviationName;
                        createJSONData.KeyData = {
                            AbbreviationName: entityObj.AbbreviationName
                        };
                        break;
                    }
                case "Bom":
                    {
                        EntityObject = entityvalue.BomObject;
                        createJSONData.entityKeys = entityObj.BomName + "__" + entityObj.BomRevision;
                        createJSONData.KeyData = {
                            BomName: entityObj.BomName,
                            BomRevision: entityObj.BomRevision
                        };
                        break;
                    }
                case "BomItem":
                    {
                        EntityObject = entityvalue.BomItemObject;
                        createJSONData.entityKeys = entityObj.BomItemName;
                        createJSONData.KeyData = {
                            BomItemName: entityObj.BomItemName
                        };
                        break;
                    }
                case "Bmr":
                    {
                        EntityObject = entityvalue.BmrObject;
                        createJSONData.entityKeys = entityObj.BmrName;
                        createJSONData.KeyData = {
                            BmrName: entityObj.BmrName
                        };
                        break;
                    }
                case "BmrItem":
                    {
                        EntityObject = entityvalue.BmrItemObject;
                        createJSONData.entityKeys = entityObj.BmrItemName;
                        createJSONData.KeyData = {
                            BmrItemName: entityObj.BmrItemName
                        };
                        break;
                    }
                case "Configuration":
                    {
                        EntityObject = entityvalue.ConfigurationObject;
                        createJSONData.entityKeys = entityObj.ConfigurationName;
                        createJSONData.KeyData = {
                            ConfigurationName: entityObj.ConfigurationName
                        };
                        break;
                    }
                case "Certification":
                    {
                        EntityObject = entityvalue.CertificationObject;
                        createJSONData.entityKeys = entityObj.CertificationName;
                        createJSONData.KeyData = {
                            CertificationName: entityObj.CertificationName
                        };
                        break;
                    }
                case "CheckList":
                    {
                        EntityObject = entityvalue.CheckListObject;;
                        createJSONData.entityKeys = entityObj.CheckListName;
                        createJSONData.KeyData = {
                            CheckListName: entityObj.CheckListName
                        };
                        break;
                    }
                case "CheckListItems":
                    {
                        EntityObject = entityvalue.CheckListItemsObject;;
                        createJSONData.entityKeys = entityObj.CheckListName;
                        createJSONData.KeyData = {
                            CheckListName: entityObj.CheckListName,
                            CheckListItemName: entityObj.CheckListItemName
                        };
                        break;
                    }
                case "Formula":
                    {
                        EntityObject = entityvalue.FormulaObject;
                        createJSONData.entityKeys = entityObj.FormulaName;
                        createJSONData.KeyData = {
                            FormulaName: entityObj.FormulaName
                        };
                        break;
                    }
                case "Shift":
                    {
                        EntityObject = entityvalue.ShiftObject;
                        createJSONData.entityKeys = entityObj.ShiftName;
                        createJSONData.KeyData = {
                            ShiftName: entityObj.ShiftName
                        };
                        break;
                    }
                case "PbomItem":
                    {
                        EntityObject = entityvalue.PbomItemObject;
                        createJSONData.entityKeys = entityObj.PbomItemName;
                        createJSONData.KeyData = {
                            PbomItemName: entityObj.PbomItemName
                        };
                        break;
                    }
                case "PackingMaterial":
                    {
                        EntityObject = entityvalue.PackingMaterialObject;
                        createJSONData.entityKeys = entityObj.PackingMaterialName;
                        createJSONData.KeyData = {
                            PackingMaterialName: entityObj.PackingMaterialName
                        };
                        break;
                    }
                case "Project":
                    {
                        EntityObject = entityvalue.ProjectObject;
                        createJSONData.entityKeys = entityObj.ProjectName;
                        createJSONData.KeyData = {
                            ProjectName: entityObj.ProjectName
                        };
                        break;
                    }
                case "Customer":
                    {
                        EntityObject = entityvalue.CustomerObject;
                        createJSONData.entityKeys = entityObj.CustomerName + "__" + entityObj.AddressType;
                        createJSONData.KeyData = {
                            CustomerName: entityObj.CustomerName,
                            AddressType: entityObj.AddressType
                        };
                        break;
                    }
                case "Manufacturer":
                    {
                        EntityObject = entityvalue.ManufacturerObject;
                        createJSONData.entityKeys = entityObj.ManufacturerName + "__" + entityObj.AddressType;
                        createJSONData.KeyData = {
                            ManufacturerName: entityObj.ManufacturerName,
                            AddressType: entityObj.AddressType
                        };
                        break;
                    }
                case "Supplier":
                    {
                        EntityObject = entityvalue.SupplierObject;
                        createJSONData.entityKeys = entityObj.SupplierName + "__" + entityObj.AddressType;
                        createJSONData.KeyData = {
                            SupplierName: entityObj.SupplierName,
                            AddressType: entityObj.AddressType
                        };
                        break;
                    }
                case "Transporter":
                    {
                        EntityObject = entityvalue.TransporterObject;
                        createJSONData.entityKeys = entityObj.TransporterName + "__" + entityObj.AddressType;
                        createJSONData.KeyData = {
                            TransporterName: entityObj.TransporterName,
                            AddressType: entityObj.AddressType
                        };
                        break;
                    }
                case "DataCollectionSet":
                    {
                        EntityObject = entityvalue.DataCollectionSetObject;
                        createJSONData.entityKeys = entityObj.DcsName;
                        createJSONData.KeyData = {
                            DcsName: entityObj.DcsName
                        };
                        break;
                    }
                case "DataCollectionSetAttribute":
                    {
                        EntityObject = entityvalue.DataCollectionSetAttributeObject;
                        createJSONData.entityKeys = entityObj.DcsName;
                        createJSONData.KeyData = {
                            DcsName: entityObj.DcsName,
                            AttributeName: entityObj.AttributeName
                        };
                        break;
                    }
                case "ProcessDataSet":
                    {
                        EntityObject = entityvalue.ProcessDataSetObject;
                        createJSONData.entityKeys = entityObj.PdsName;
                        createJSONData.KeyData = {
                            PdsName: entityObj.PdsName
                        };
                        break;
                    }
                case "ProcessDataSetAttribute":
                    {
                        EntityObject = entityvalue.ProcessDataSetAttributeObject;
                        createJSONData.entityKeys = entityObj.PdsName;
                        createJSONData.KeyData = {
                            PdsName: entityObj.PdsName,
                            AttributeName: entityObj.AttributeName,
                            PDSSet: entityObj.PDSSet
                        };
                        break;
                    }
                case "LineClearanceCheck":
                    {
                        EntityObject = entityvalue.LineClearanceCheckObject;
                        createJSONData.entityKeys = entityObj.LccName;
                        createJSONData.KeyData = {
                            LccName: entityObj.LccName
                        };
                        break;
                    }
                case "LineClearanceCheckAttribute":
                    {
                        EntityObject = entityvalue.LineClearanceCheckAttributeObject;
                        createJSONData.entityKeys = entityObj.LccName;
                        createJSONData.KeyData = {
                            LccName: entityObj.LccName,
                            AttributeName: entityObj.AttributeName,
                            LCCSet: entityObj.LCCSet
                        };
                        break;
                    }
                case "YCR":
                    {
                        EntityObject = entityvalue.YCRObject;
                        createJSONData.entityKeys = entityObj.YcrName;
                        createJSONData.KeyData = {
                            YcrName: entityObj.YcrName
                        };
                        break;
                    }
                case "YCRAttribute":
                    {
                        EntityObject = entityvalue.YCRAttributeObject;
                        createJSONData.entityKeys = entityObj.YcrName;
                        createJSONData.KeyData = {
                            YcrName: entityObj.YcrName,
                            AttributeName: entityObj.AttributeName,
                            YCRSet: entityObj.YCRSet
                        };
                        break;
                    }
                case "Email":
                    {
                        EntityObject = entityvalue.EmailObject;
                        createJSONData.entityKeys = entityObj.EmailName;
                        createJSONData.KeyData = {
                            EmailName: entityObj.EmailName
                        };
                        break;
                    }
                case "Equipment":
                    {
                        EntityObject = entityvalue.EquipmentObject;
                        createJSONData.entityKeys = entityObj.EquipmentName;
                        createJSONData.KeyData = {
                            EquipmentName: entityObj.EquipmentName
                        };
                        break;
                    }
                case "EquipmentCategory":
                    {
                        EntityObject = entityvalue.EquipmentCategoryObject;
                        createJSONData.entityKeys = entityObj.EquipmentCategoryName;
                        createJSONData.KeyData = {
                            EquipmentCategoryName: entityObj.EquipmentCategoryName
                        };
                        break;
                    }
                case "EProcedure":
                    {
                        EntityObject = entityvalue.EProcedureObject;
                        createJSONData.entityKeys = entityObj.EProcedureName;
                        createJSONData.KeyData = {
                            EProcedureName: entityObj.EProcedureName
                        };
                        break;
                    }
                case "Factory":
                    {
                        EntityObject = entityvalue.FactoryObject;
                        createJSONData.entityKeys = entityObj.FactoryName;
                        createJSONData.KeyData = {
                            FactoryName: entityObj.FactoryName
                        };
                        break;
                    }
                case "Groups":
                    {
                        EntityObject = entityvalue.GroupsObject;
                        createJSONData.entityKeys = entityObj.GroupName;
                        createJSONData.KeyData = {
                            GroupName: entityObj.GroupName
                        };
                        break;
                    }
                case "Label":
                    {
                        EntityObject = entityvalue.LabelObject;
                        createJSONData.entityKeys = entityObj.LabelName;
                        createJSONData.KeyData = {
                            LabelName: entityObj.LabelName
                        };
                        break;
                    }
                case "Industry":
                    {
                        EntityObject = entityvalue.IndustryObject;
                        createJSONData.entityKeys = entityObj.IndustryName;
                        createJSONData.KeyData = {
                            IndustryName: entityObj.IndustryName
                        };
                        break;
                    }
                case "Operation":
                    {
                        EntityObject = entityvalue.OperationObject;
                        createJSONData.entityKeys = entityObj.OperationName;
                        createJSONData.KeyData = {
                            OperationName: entityObj.OperationName
                        };
                        break;
                    }
                case "PageDetails":
                    {
                        EntityObject = entityvalue.PageDetailsObject;
                        createJSONData.entityKeys = entityObj.PageDetailsName;
                        createJSONData.KeyData = {
                            PageDetailsName: entityObj.PageDetailsName
                        };
                        break;
                    }
                case "Part":
                    {
                        EntityObject = entityvalue.PartObject;
                        createJSONData.entityKeys = entityObj.PartName + "__" + entityObj.PartRevision;
                        createJSONData.KeyData = {
                            PartName: entityObj.PartName,
                            PartRevision: entityObj.PartRevision
                        };
                        break;
                    }
                case "Pbom":
                    {
                        EntityObject = entityvalue.PbomObject;
                        createJSONData.entityKeys = entityObj.PbomName + "__" + entityObj.PbomRevision;
                        createJSONData.KeyData = {
                            PbomName: entityObj.PbomName,
                            PbomRevision: entityObj.PbomRevision
                        };
                        break;
                    }
                case "Prefix":
                    {
                        EntityObject = entityvalue.PrefixObject;
                        createJSONData.entityKeys = entityObj.PrefixName;
                        createJSONData.KeyData = {
                            PrefixName: entityObj.PrefixName
                        };
                        break;
                    }
                case "Privileges":
                    {
                        EntityObject = entityvalue.PrivilegesObject;
                        createJSONData.entityKeys = entityObj.PrivilegesName;
                        createJSONData.KeyData = {
                            PrivilegesName: entityObj.PrivilegesName
                        };
                        break;
                    }
                case "ProductionLine":
                    {
                        EntityObject = entityvalue.ProductionLineObject;
                        createJSONData.entityKeys = entityObj.ProductionLineName;
                        createJSONData.KeyData = {
                            ProductionLineName: entityObj.ProductionLineName
                        };
                        break;
                    }
                case "ReasonCodes":
                    {
                        EntityObject = entityvalue.ReasonCodesObject;
                        createJSONData.entityKeys = entityObj.ReasonCodesName;
                        createJSONData.KeyData = {
                            ReasonCodesName: entityObj.ReasonCodesName
                        };
                        break;
                    }
                case "Roles":
                    {
                        EntityObject = entityvalue.RolesObject;
                        createJSONData.entityKeys = entityObj.RolesName;
                        createJSONData.KeyData = {
                            RolesName: entityObj.RolesName
                        };
                        break;
                    }
                case "Rule":
                    {
                        EntityObject = entityvalue.RuleObject;
                        createJSONData.entityKeys = entityObj.RuleName;
                        createJSONData.KeyData = {
                            RuleName: entityObj.RuleName
                        };
                        break;
                    }
                case "WorkCenter":
                    {
                        EntityObject = entityvalue.WorkCenterObject;
                        createJSONData.entityKeys = entityObj.WorkCenterName;
                        createJSONData.KeyData = {
                            WorkCenterName: entityObj.WorkCenterName
                        };
                        break;
                    }
                case "Workflow":
                    {
                        EntityObject = entityvalue.WorkflowObject;
                        createJSONData.entityKeys = entityObj.WorkflowName;
                        createJSONData.KeyData = {
                            WorkflowName: entityObj.WorkflowName
                        };
                        break;
                    }
                case "WorkflowDetails":
                    {
                        EntityObject = entityvalue.WorkflowDetailsObject;
                        createJSONData.entityKeys = entityObj.WorkflowName;
                        createJSONData.KeyData = {
                            WorkflowName: entityObj.WorkflowName,
                            TargetOperationName: entityObj.TargetOperationName,
                            SourceOperationName: entityObj.SourceOperationName
                        };
                        break;
                    }
                case "WorkflowStep":
                    {
                        EntityObject = entityvalue.WorkflowStepObject;
                        createJSONData.entityKeys = entityObj.WorkflowNameParam.WorkflowName;
                        createJSONData.KeyData = {
                            WorkflowId: entityObj.WorkflowId
                        };
                        break;
                    }
                case "WorkInstruction":
                    {
                        EntityObject = entityvalue.WorkInstructionObject;
                        createJSONData.entityKeys = entityObj.WorkInstructionName;
                        createJSONData.KeyData = {
                            WorkInstructionName: entityObj.WorkInstructionName
                        };
                        break;
                    }
                case "UOM":
                    {
                        EntityObject = entityvalue.UOMObject;
                        createJSONData.entityKeys = entityObj.UOMName;
                        createJSONData.KeyData = {
                            UOMName: entityObj.UOMName
                        };
                        break;
                    }
                case "Specification":
                    {
                        EntityObject = entityvalue.SpecificationObject;
                        createJSONData.entityKeys = entityObj.SpecificationName;
                        createJSONData.KeyData = {
                            SpecificationName: entityObj.SpecificationName
                        };
                        break;
                    }
                case "SamplingPlan":
                    {
                        EntityObject = entityvalue.SamplingPlanObject;
                        createJSONData.entityKeys = entityObj.SamplingPlanName;
                        createJSONData.KeyData = {
                            SamplingPlanName: entityObj.SamplingPlanName
                        };
                        break;
                    }
                case "OperationQC":
                    {
                        EntityObject = entityvalue.OperationQCObject;
                        createJSONData.entityKeys = entityObj.OperationName;
                        createJSONData.KeyData = {
                            OperationName: entityObj.OperationName
                        };
                        break;
                    }
                case "ProcessDataSetQC":
                    {
                        EntityObject = entityvalue.ProcessDataSetQCObject;
                        createJSONData.entityKeys = entityObj.PdsName;
                        createJSONData.KeyData = {
                            PdsName: entityObj.PdsName
                        };
                        break;
                    }
                case "ProcessDataSetQCAttribute":
                    {
                        EntityObject = entityvalue.ProcessDataSetQCAttributeObject;
                        createJSONData.entityKeys = entityObj.PdsName;
                        createJSONData.KeyData = {
                            PdsName: entityObj.PdsName,
                            AttributeName: entityObj.AttributeName,
                            PDSSet: entityObj.PDSSet
                        };
                        break;
                    }
                case "YCRQC":
                    {
                        EntityObject = entityvalue.YCRQCObject;
                        createJSONData.entityKeys = entityObj.YcrName;
                        createJSONData.KeyData = {
                            YcrName: entityObj.YcrName
                        };
                        break;
                    }
                case "YCRQCAttribute":
                    {
                        EntityObject = entityvalue.YCRQCAttributeObject;
                        createJSONData.entityKeys = entityObj.YcrName;
                        createJSONData.KeyData = {
                            YcrName: entityObj.YcrName,
                            AttributeName: entityObj.AttributeName,
                            YCRSet: entityObj.YCRSet
                        };
                        break;
                    }
                case "DesignerHierarchy":
                    {
                        EntityObject = entityvalue.DesignerHierarchyObject;
                        createJSONData.entityKeys = entityObj.DesignerHierarchyName;
                        createJSONData.KeyData = {
                            DesignerHierarchyName: entityObj.DesignerHierarchyName
                        };
                        break;
                    }
                default:
                    break;
            }
            createJSONData.EntityName = entityType;
            createJSONData.SessionUser = sessionUserId;
            createJSONData.importJobIdParam = importJobId;
            var detailId = importAction(createJSONData, EntityObject, entityObj);
            var importDetailsJSONObjects = {};
            importDetailsJSONObjects.object = entityObj;
            importDetailsJSONObjects.detailId = detailId;
            importDetailsJSONObjects.importJobId = importJobId;
            importDetailsJSONObjects.entityType = entityType;
            importDetailsJSONArray[importDetailsJSONArray.length] = importDetailsJSONObjects;
        }
    }
    entityObj = null;
    var entityHeaderDetails = ImportHeaderObject.$get({
        ImportJobId: importJobId
    });
    entityHeaderDetails.TotalRecordsImported = totalObjectCount;
    entityHeaderDetails.ImportCompleteTime = new Date().toLocaleDateString();
    entityHeaderDetails.ImportJobStatus = 'COMPLETED';
    entityHeaderDetails.$save();
    $.response.status = $.net.http.CREATED;
    $.response.setBody(JSON.stringify(importDetailsJSONArray));
}

function importAction(createJSONData, EntityObject, entityObj) {
    var detailId = null;
    var importType = null;
    var sEntityName = createJSONData.EntityName;
    var importJobIdParam = createJSONData.importJobIdParam;
    var sessionUser = createJSONData.SessionUser;
    var keyvaluedata = createJSONData.KeyData;
    var entityKeys = createJSONData.entityKeys;
    if (EntityObject !== undefined && EntityObject !== null) {
        var oEntity = EntityObject.$find(keyvaluedata);
        if (oEntity !== null) {
            importType = "PENDING_DECISION";
            detailId = insertImportDetails(entityKeys, sEntityName, importType, importJobIdParam);
        } else {
            var oModelTran = logModelTransaction("SAVE_AS_IMPORT", "ImportObject" + "_" + sEntityName, "", sEntityName, keyvaluedata, sessionUser);
            entityObj.ModelTransactions = oModelTran;
            var attributeObject = entityvalue.AttributeSetObject.$get({
                EntityKey: entityKeys,
                EntityName: sEntityName
            });
            if (attributeObject !== null && attributeObject !== undefined) {
                entityObj.AttributeSetColumn = attributeObject;
            } else {
                var newAttributSet = {};
                newAttributSet.EntityKey = entityKeys;
                newAttributSet.EntityName = sEntityName;
                var newEntityAttributeSet = new entityvalue.AttributeSetObject(newAttributSet);
                newEntityAttributeSet.$save();
                entityObj.AttributeSetColumn = newEntityAttributeSet;
            }
            if (sEntityName === "BomItem") {
                if (entityObj.PartKey !== undefined) {
                    if ((entityObj.PartKey.PartName != null) && (entityObj.PartKey.PartRevision != null)) entityObj.PartKey = entityvalue.PartObject.$get({
                        PartName: entityObj.PartKey.PartName,
                        PartRevision: entityObj.PartKey.PartRevision
                    });
                }
                if (entityObj.AlternatePartKey !== undefined) {
                    if ((entityObj.AlternatePartKey.PartName != null) && (entityObj.AlternatePartKey.PartRevision != null)) entityObj.AlternatePartKey = entityvalue.PartObject.$get({
                        PartName: entityObj.AlternatePartKey.PartName,
                        PartRevision: entityObj.AlternatePartKey.PartRevision
                    });
                }
                if (entityObj.BomKey !== undefined) {
                    if ((entityObj.BomKey.BomName != null) && (entityObj.BomKey.BomRevision != null)) entityObj.BomKey = entityvalue.BomObject.$get({
                        BomName: entityObj.BomKey.BomName,
                        BomRevision: entityObj.BomKey.BomRevision
                    });
                }
                if (entityObj.WorkflowStepKey !== undefined) {
                    if (entityObj.WorkflowStepKey.WorkflowId != null) entityObj.WorkflowStepKey = entityvalue.WorkflowStepObject.$get({
                        WorkflowId: entityObj.WorkflowStepKey.WorkflowId
                    });
                }
                if (entityObj.WorkflowKey !== undefined) {
                    if (entityObj.WorkflowKey.WorkflowName != null) entityObj.WorkflowKey = entityvalue.WorkflowObject.$get({
                        WorkflowName: entityObj.WorkflowKey.WorkflowName
                    });
                }
            } else if (sEntityName === "BmrItem") {
                if (entityObj.BmrName !== undefined) {
                    if ((entityObj.BmrName.BmrName != null)) entityObj.BmrName = entityvalue.BmrObject.$get({
                        BmrName: entityObj.BmrName.BmrName
                    });
                }
            } else if (sEntityName === "ReasonCodes") {
                if (entityObj.Operations !== undefined) {
                    if (entityObj.Operations.OperationName != null) entityObj.Operations = entityvalue.OperationObject.$get({
                        OperationName: entityObj.Operations.OperationName
                    });
                }
            } else if (sEntityName === "Equipment") {
                if (entityObj.Category !== undefined) {
                    if (entityObj.Category.EquipmentCategoryName != null) entityObj.Category = entityvalue.EquipmentCategoryObject.$get({
                        OperationName: entityObj.Category.EquipmentCategoryName
                    });
                }
            } else if (sEntityName === "SamplingPlan") {
                if (entityObj.SamplingDCS !== undefined) {
                    if (entityObj.SamplingDCS.DcsName != null) entityObj.SamplingDCS = entityvalue.DataCollectionSetObject.$get({
                        DcsName: entityObj.SamplingDCS.DcsName
                    });
                }
                if (entityObj.EquipmentName !== undefined) {
                    if (entityObj.EquipmentName.EquipmentName != null) entityObj.EquipmentName = entityvalue.EquipmentObject.$get({
                        EquipmentName: entityObj.EquipmentName.EquipmentName
                    });
                }
            } else if (sEntityName === "Specification") {
                if (entityObj.BomName !== undefined) {
                    if ((entityObj.BomName.BomName != null) && (entityObj.BomName.BomRevision != null)) entityObj.BomName = entityvalue.BomObject.$get({
                        BomName: entityObj.BomName.BomName,
                        BomRevision: entityObj.BomName.BomRevision
                    });
                }
                if (entityObj.BomName !== undefined) {
                    if ((entityObj.BomName.BomName != null) && (entityObj.BomName.BomRevision != null)) entityObj.BomName = entityvalue.BomObject.$get({
                        BomName: entityObj.BomName.BomName,
                        BomRevision: entityObj.BomName.BomRevision
                    });
                }
                if (entityObj.WorkFlowName !== undefined) {
                    if ((entityObj.WorkFlowName.WorkflowName != null)) entityObj.WorkFlowName = entityvalue.WorkflowObject.$get({
                        WorkflowName: entityObj.WorkFlowName.WorkflowName
                    });
                }
                if (entityObj.ProductionLineObject !== undefined) {
                    if ((entityObj.ProductionLineObject.ProductionLineName != null)) entityObj.ProductionLineObject = entityvalue.ProductionLineObject.$get({
                        ProductionLineName: entityObj.ProductionLineObject.ProductionLineName
                    });
                }
            } else if (sEntityName === "Part") {
                if (entityObj.SpecificationName !== undefined) {
                    if (entityObj.SpecificationName.SpecificationName != null) entityObj.SpecificationName = entityvalue.SpecificationObject.$get({
                        SpecificationName: entityObj.SpecificationName.SpecificationName
                    });
                }
            } else if (sEntityName === "Pbom") {
                if (entityObj.SpecificationName !== undefined) {
                    if (entityObj.SpecificationName.SpecificationName != null) entityObj.SpecificationName = entityvalue.SpecificationObject.$get({
                        SpecificationName: entityObj.SpecificationName.SpecificationName
                    });
                }
            } else if (sEntityName === "EProcedure") {
                if (entityObj.Operations !== undefined) {
                    if (entityObj.Operations.OperationName != null) entityObj.Operations = entityvalue.OperationObject.$get({
                        OperationName: entityObj.Operations.OperationName
                    });
                }
            }
            if (sEntityName === "WorkflowStep") {
                delete entityObj.WorkflowId;
                if (entityObj.WorkflowNameParam !== undefined) {
                    if (entityObj.WorkflowNameParam.WorkflowName != null) entityObj.WorkflowNameParam = entityvalue.WorkflowObject.$get({
                        WorkflowName: entityObj.WorkflowNameParam.WorkflowName
                    });
                }
            }
            entityObj.DeletionAllowed = "TRUE";
            entityObj.ModificationAllowed = "TRUE";
            oEntity = new EntityObject(entityObj);
            oEntity.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(entityObj));
            importType = "INSERTED_NEW";
            detailId = insertImportDetails(createJSONData.entityKeys, sEntityName, importType, importJobIdParam);
        }
    } else {}
    return detailId;
}

function insertImportDetails(entityKey, entityNameParam, importType, importJobIdParam) {
    var oEntity = null;
    var entityObject = {};
    try {
        if (ImportDetailsObject !== null && ImportDetailsObject !== undefined) {
            var importObject = ImportHeaderObject.$get({
                ImportJobId: importJobIdParam
            });
            entityObject.RecordId = entityKey;
            entityObject.RecordType = entityNameParam;
            entityObject.ImportType = importType;
            entityObject.ImportHeaderRef = importObject;
            oEntity = new ImportDetailsObject(entityObject);
            oEntity.$save();
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("No Import Details Object Found");
        }
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    } finally {}
    return oEntity.DetailId;
}