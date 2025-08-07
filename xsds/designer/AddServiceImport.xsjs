var responseBody = null;
var schemaName="";
var cdsName="";

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var ImportDetailsObject = XSDS.$importEntity(schemaName, cdsName+"ImportDetails", {
    DetailId: {
        $key:  "\""+schemaName+"\".\""+schemaName+".sequence::ImportDetailsId\""
    }
});
var ImportHeaderObject = XSDS.$importEntity(schemaName, cdsName+"ImportHeader");
var ImportTestIdObject = XSDS.$importEntity(schemaName, cdsName+"TestImport", {
    TestId: {
        $key:  "\""+schemaName+"\".\""+schemaName+".sequence::ImportTestId\""
    }
});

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
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::modelTransactionId\""
        }
    });
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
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
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var keyData = viewData.KeyData;
        var sEntityName = viewData.EntityName;
        var oJSONEntityData = viewData.JSONEntityData;
        var sessionUser = viewData.SessionUser;
        var importJobIdParam = viewData.importJobIdParam;
        
        schemaName = viewData.schemaName;
        cdsName    = viewData.cdsName;
        
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntity = EntityObject.$get(keyData);
                var importType = null;
                var oEntityCompare = oEntity;
                if (oEntity !== null) {
                    importType = "PENDING_DECISION";
                    var keyvaluedata = getEntityvalue(sEntityName, keyData);
                    var detailId = insertImportDetails(keyvaluedata, sEntityName, importType, importJobIdParam);
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(detailId));
                   
                } else {
                    var oModelTran = logModelTransaction("CREATE", oJSONEntityData, "", sEntityName, keyData, sessionUser);
                    oJSONEntityData.ModelTransactions = oModelTran;
                    oEntity = new EntityObject(oJSONEntityData);
                    oEntity.$save();
                    importType = "INSERTED_NEW";
                    var keyvaluedata = getEntityvalue(sEntityName, keyData);
                    var detailId = insertImportDetails(keyvaluedata, sEntityName, importType, importJobIdParam);
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(detailId));
                   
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
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}

function getEntityvalue(entityName, keyData) {
    var viewFilterData = null;
    switch (entityName) {
        case "ApplicationUser":
            {
                viewFilterData = keyData.UserId;
                break;
            }
        case "Bom":
            {
                viewFilterData = keyData.BomName;
                break;
            }
        case "BomItem":
            {
                viewFilterData = keyData.BomItemName;
                break;
            }
        case "Configuration":
            {
                viewFilterData = keyData.ConfigurationName;
                break;
            }
        case "Certification":
            {
                viewFilterData = keyData.CertificationName;
                break;
            }
        case "CheckList":
            {
                viewFilterData = keyData.CheckListName;
                break;
            }
        case "Customer":
            {
                viewFilterData = keyData.CustomerName;
                break;
            }
        case "Manufacturer":
            {
                viewFilterData = keyData.ManufacturerName;
                break;
            }
        case "Supplier":
            {
                viewFilterData = keyData.SupplierName;
                break;
            }
        case "Transporter":
            {
                viewFilterData = keyData.TransporterName;
                break;
            }
        case "DataCollectionSet":
            {
                viewFilterData = keyData.DcsName;
                break;
            }
        case "Email":
            {
                viewFilterData = keyData.EmailName;
                break;
            }
        case "Equipment":
            {
                viewFilterData = keyData.EquipmentName;
                break;
            }
        case "Factory":
            {
                viewFilterData = keyData.FactoryName;
                break;
            }
        case "Groups":
            {
                viewFilterData = keyData.GroupName;
                break;
            }
        case "Operation":
            {
                viewFilterData = keyData.OperationName;
                break;
            }
        case "PageDetails":
            {
                viewFilterData = keyData.PageDetailsName;
                break;
            }
        case "Part":
            {
                viewFilterData = keyData.PartName;
                break;
            }
        case "Privileges":
            {
                viewFilterData = keyData.PrivilegesName;
                break;
            }
        case "ProductionLine":
            {
                viewFilterData = keyData.ProductionLineName;
                break;
            }
        case "ReasonCodes":
            {
                viewFilterData = keyData.ReasonCodesName;
                break;
            }
        case "Roles":
            {
                viewFilterData = keyData.RolesName;
                break;
            }
        case "Rule":
            {
                viewFilterData = keyData.RuleName;
                break;
            }
        case "WorkCenter":
            {
                viewFilterData = keyData.WorkCenterName;
                break;
            }
        case "Workflow":
            {
                viewFilterData = keyData.WorkflowName;
                break;
            }
        case "WorkInstruction":
            {
                viewFilterData = keyData.WorkInstructionName;
                break;
            }
        case "UOM":
            {
                viewFilterData = keyData.UOMName;
                break;
            }
        default:
            break;
    }
    return viewFilterData;
}