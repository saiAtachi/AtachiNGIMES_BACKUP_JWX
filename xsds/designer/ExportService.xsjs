var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var schemaName = "";
var cdsName = "";
var ExportEntityObject = "";
var EntityObject1 = "";
var entity = "";
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var action = viewData.Action;
        var oJSONEntityData = null;
        ExportEntityObject = XSDS.$importEntity(schemaName, cdsName + "ExportDetails", {
            DetailId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ExportDetailsId\""
            }
        });
        EntityObject1 = XSDS.$importEntity(schemaName, cdsName + "ExportHeader", {
            ExportJobId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::ExportAndImportId\""
            }
        });
        var finalCondition = [];
        var entityvalue = {};
        entity = ["ApplicationUser", "Abbreviation", "Bom", "BomItem", "Bmr", "BmrItem", "Configuration", "Certification", "CheckList", "CheckListItems", "Formula", "Customer", "Manufacturer", "Supplier", "Transporter", "DataCollectionSet", "DataCollectionSetAttribute", "ProcessDataSet", "ProcessDataSetAttribute", "LineClearanceCheck", "LineClearanceCheckAttribute", "YCR", "YCRAttribute", "Pbom", "PbomItem", "PackingMaterial", "Email", "Equipment", "EquipmentCategory", "EProcedure", "Factory", "Groups", "Label", "Industry", "Operation", "PageDetails", "Part", "Prefix", "Privileges", "ProductionLine", "ReasonCodes", "Roles", "Rule", "WorkCenter", "WorkInstruction", "Workflow", "WorkflowDetails", "WorkflowStep", "UOM", "AttributeSet", "Specification", "SamplingPlan", "Shift", "OperationQC", "ProcessDataSetQC", "ProcessDataSetQCAttribute", "YCRQC", "YCRQCAttribute", "BmrQC", "DesignerHierarchy", "Project"];
        for (var i = 0; i < entity.length; i++) entityvalue[entity[i] + "Object"] = XSDS.$importEntity(schemaName, cdsName + entity[i], {}, {
            $schemaName: schemaName
        });
        switch (action) {
            case "addImportandExportHeader":
                {
                    var totalObjectCount = viewData.allObjectsArray.length;
                    var startDate = new Date();
                    var oJSONEntityData1 = {};
                    var exportJobId = null;
                    oJSONEntityData1.UserId = viewData.SessionUserId;
                    oJSONEntityData1.ExportJobStatus = "STARTED";
                    oJSONEntityData1.TotalRecordsExported = totalObjectCount;
                    oJSONEntityData1.ExportStartTime = startDate.toDateString();
                    exportJobId = addImportandExportHeader(oJSONEntityData1);
                    var entity = '';
                    var entityKeys = [];
                    var textToWrite = '{"d" : [';
                    for (var index = 0; index < viewData.allObjectsArray.length; index++) {
                        var objArray = viewData.allObjectsArray[index].split(',');
                        if (objArray.length == 2) {
                            if (entity != '') {
                                if (entity === objArray[0]) {
                                    entityKeys[entityKeys.length] = objArray[1];
                                } else {
                                    finalCondition = [];
                                    setExportDetails(entity, entityKeys, exportJobId);
                                    var viewFilterData = getEntityvalue(entity, entityKeys);
                                    entityKeys = [];
                                    for (var i = 0; i < viewFilterData.length; i++) {
                                        var textvalue = returnQuery(viewFilterData[i]);
                                        textToWrite = textToWrite + '{"entityName":' + '"' + entity + '"' + ',"results":' + JSON.stringify(textvalue) + "},";
                                    }
                                    entity = objArray[0];
                                    entityKeys[entityKeys.length] = objArray[1];
                                }
                            } else {
                                entity = objArray[0];
                                entityKeys[entityKeys.length] = objArray[1];
                            }
                        }
                    }
                    finalCondition = [];
                    setExportDetails(entity, entityKeys, exportJobId);
                    var viewFilterData1 = getEntityvalue(entity, entityKeys);
                    if ("YCR" !== entity && "CheckList" !== entity && "Workflow" !== entity && "DataCollectionSet" !== entity && "ProcessDataSet" !== entity && "LineClearanceCheck" !== entity && "ProcessDataSetQC" !== entity && "YCRQC" !== entity) {
                        for (var i = 0; i < viewFilterData1.length - 1; i++) {
                            var textvalue3 = returnQuery(viewFilterData1[i]);
                            textToWrite = textToWrite + '{"entityName":' + '"' + entity + '"' + ',"results":' + JSON.stringify(textvalue3) + "},";
                        }
                        var textvalue1 = returnQuery(viewFilterData1[viewFilterData1.length - 1]);
                        textToWrite = textToWrite + '{"entityName":' + '"' + entity + '"' + ',"results":' + JSON.stringify(textvalue1) + "}]}";
                    }
                    var entity1 = ["Workflow", "WorkflowDetails", "WorkflowStep"];
                    if (entity === "Workflow") {
                        var viewFilterData2 = getEntityvalue(entity, entityKeys);
                        for (var i = 0; i < viewFilterData2.length - 1; i++) {
                            var textvalue2 = returnQuery(viewFilterData2[i]);
                            textToWrite = textToWrite + '{"entityName":' + '"' + entity1[i] + '"' + ',"results":' + JSON.stringify(textvalue2) + "},";
                        }
                        var textvalue21 = returnQuery(viewFilterData2[viewFilterData2.length - 1]);
                        textToWrite = textToWrite + '{"entityName":' + '"' + entity1[i] + '"' + ',"results":' + JSON.stringify(textvalue21) + "}]}";
                    }
                    var datacollectionEntity = ["DataCollectionSet", "DataCollectionSetAttribute"];
                    if (entity === "DataCollectionSet") {
                        var viewFilterData3 = getEntityvalue(entity, entityKeys);
                        for (var j = 0; j < viewFilterData3.length - 1; j++) {
                            var textvalue2 = returnQuery(viewFilterData3[j]);
                            textToWrite = textToWrite + '{"entityName":' + '"' + datacollectionEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue2) + "},";
                        }
                        var textvalue21 = returnQuery(viewFilterData3[viewFilterData3.length - 1]);
                        textToWrite = textToWrite + '{"entityName":' + '"' + datacollectionEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue21) + "}]}";
                    }
                    var checklistEntity = ["CheckList", "CheckListItems"];
                    if (entity === "CheckList") {
                        var viewFilterData4 = getEntityvalue(entity, entityKeys);
                        for (var k = 0; k < viewFilterData4.length - 1; k++) {
                            var textvalue2 = returnQuery(viewFilterData4[k]);
                            textToWrite = textToWrite + '{"entityName":' + '"' + checklistEntity[k] + '"' + ',"results":' + JSON.stringify(textvalue2) + "},";
                        }
                        var textvalue21 = returnQuery(viewFilterData4[viewFilterData4.length - 1]);
                        textToWrite = textToWrite + '{"entityName":' + '"' + checklistEntity[k] + '"' + ',"results":' + JSON.stringify(textvalue21) + "}]}";
                    }
                    var processDatasetEntity = ["ProcessDataSet", "ProcessDataSetAttribute"];
                    if (entity === "ProcessDataSet") {
                        var viewFilterData3 = getEntityvalue(entity, entityKeys);
                        for (var j = 0; j < viewFilterData3.length - 1; j++) {
                            var textvalue2 = returnQuery(viewFilterData3[j]);
                            textToWrite = textToWrite + '{"entityName":' + '"' + processDatasetEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue2) + "},";
                        }
                        var textvalue21 = returnQuery(viewFilterData3[viewFilterData3.length - 1]);
                        textToWrite = textToWrite + '{"entityName":' + '"' + processDatasetEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue21) + "}]}";
                    }
                    var processDatasetQCEntity = ["ProcessDataSetQC", "ProcessDataSetQCAttribute"];
                    if (entity === "ProcessDataSetQC") {
                        var viewFilterData3 = getEntityvalue(entity, entityKeys);
                        for (var j = 0; j < viewFilterData3.length - 1; j++) {
                            var textvalue2 = returnQuery(viewFilterData3[j]);
                            textToWrite = textToWrite + '{"entityName":' + '"' + processDatasetQCEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue2) + "},";
                        }
                        var textvalue21 = returnQuery(viewFilterData3[viewFilterData3.length - 1]);
                        textToWrite = textToWrite + '{"entityName":' + '"' + processDatasetQCEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue21) + "}]}";
                    }
                    var lineclearanceCheckEntity = ["LineClearanceCheck", "LineClearanceCheckAttribute"];
                    if (entity === "LineClearanceCheck") {
                        var viewFilterData3 = getEntityvalue(entity, entityKeys);
                        for (var j = 0; j < viewFilterData3.length - 1; j++) {
                            var textvalue2 = returnQuery(viewFilterData3[j]);
                            textToWrite = textToWrite + '{"entityName":' + '"' + lineclearanceCheckEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue2) + "},";
                        }
                        var textvalue21 = returnQuery(viewFilterData3[viewFilterData3.length - 1]);
                        textToWrite = textToWrite + '{"entityName":' + '"' + lineclearanceCheckEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue21) + "}]}";
                    }
                    var ycrEntity = ["YCR", "YCRAttribute"];
                    if (entity === "YCR") {
                        var viewFilterData3 = getEntityvalue(entity, entityKeys);
                        for (var j = 0; j < viewFilterData3.length - 1; j++) {
                            var textvalue2 = returnQuery(viewFilterData3[j]);
                            textToWrite = textToWrite + '{"entityName":' + '"' + ycrEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue2) + "},";
                        }
                        var textvalue21 = returnQuery(viewFilterData3[viewFilterData3.length - 1]);
                        textToWrite = textToWrite + '{"entityName":' + '"' + ycrEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue21) + "}]}";
                    }
                    var ycrEntity = ["YCRQC", "YCRQCAttribute"];
                    if (entity === "YCRQC") {
                        var viewFilterData3 = getEntityvalue(entity, entityKeys);
                        for (var j = 0; j < viewFilterData3.length - 1; j++) {
                            var textvalue2 = returnQuery(viewFilterData3[j]);
                            textToWrite = textToWrite + '{"entityName":' + '"' + ycrEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue2) + "},";
                        }
                        var textvalue21 = returnQuery(viewFilterData3[viewFilterData3.length - 1]);
                        textToWrite = textToWrite + '{"entityName":' + '"' + ycrEntity[j] + '"' + ',"results":' + JSON.stringify(textvalue21) + "}]}";
                    }
                    var headerFinishData = {};
                    headerFinishData.ExportJobStatus = 'COMPLETED';
                    headerFinishData.ExportJobId = exportJobId;
                    headerFinishData.ExportCompleteTime = new Date().toDateString();
                    updateUserAttribute(headerFinishData);
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(textToWrite));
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
    responseBody = responseBody + 'Exception in main' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}

function addImportandExportHeader(oJSONEntityData) {
    var entityObject = null;
    if (oJSONEntityData !== undefined && oJSONEntityData !== null && oJSONEntityData !== "") {
        if (EntityObject1 !== undefined && EntityObject1 !== null) {
            entityObject = new EntityObject1(oJSONEntityData);
            entityObject.$save();
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject1);
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Key is null or empty=" + keyData);
    }
    return entityObject.ExportJobId;
}

function updateExportDetalis(oJSONEntityData) {
    if (oJSONEntityData !== undefined && oJSONEntityData !== null && oJSONEntityData !== "") {
        if (ExportEntityObject !== undefined && ExportEntityObject !== null) {
            if (EntityObject1 !== undefined && EntityObject1 !== null) {
                var entityObject1 = EntityObject1.$get({
                    ExportJobId: oJSONEntityData.ExportHeaderRef
                });
                var entityObject = new ExportEntityObject();
                entityObject.RecordId = oJSONEntityData.RecordId;
                entityObject.RecordType = oJSONEntityData.RecordType;
                entityObject.ExportHeaderRef = entityObject1;
                entityObject.$save();
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name=" + EntityObject);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject);
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Key is null or empty=");
    }
}

function returnQuery(viewFilterData) {
    var oEntityQuery;
    var oEntity;
    var condition = viewFilterData.Condition;
    var EntityObject = viewFilterData.EntityObject;
    if (EntityObject !== undefined && EntityObject !== null) {
        oEntityQuery = EntityObject.$query();
        if (condition !== undefined && condition !== null) {
            var conObj = null;
            var flag = true;
            for (var cond in condition) {
                if (condition[cond].ConType === "like")
                    if (conObj === null) {
                        conObj = EntityObject.$field(condition[cond].ColumnName).$like(condition[cond].Value);
                    } else {
                        conObj = conObj.$and(EntityObject.$field(condition[cond].ColumnName).$like(condition[cond].Value));
                    } else {
                    if (flag) {
                        if (condition[cond].Value instanceof Array) {
                            for (var index = 0; index < condition[cond].Value.length; index++) {
                                if (conObj === null) {
                                    conObj = EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value[index]);
                                } else {
                                    conObj = conObj.$or(EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value[index]));
                                }
                            }
                        } else {
                            conObj = EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value);
                        }
                        flag = false;
                    } else if (condition[cond].ConType === "or") {
                        if (condition[cond].Value instanceof Array) {
                            for (var index = 0; index < condition[cond].Value.length; index++) {
                                if (conObj === null) {
                                    conObj = EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value[index]);
                                } else {
                                    conObj = conObj.$or(EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value[index]));
                                }
                            }
                        } else {
                            conObj = conObj.$or(EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value));
                        }
                    } else {
                        if (condition[cond].Value instanceof Array) {
                            for (var index = 0; index < condition[cond].Value.length; index++) {
                                if (conObj === null) {
                                    conObj = EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value[index]);
                                } else {
                                    conObj = conObj.$or(EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value[index]));
                                }
                            }
                        } else {
                            conObj = conObj.$and(EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value));
                        }
                    }
                }
            }
            oEntityQuery = oEntityQuery.$where(conObj);
        }
        oEntity = oEntityQuery.$execute();
        $.trace.debug("Final Result=" + JSON.stringify(oEntity));
        if (oEntity === {}) {
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify({}));
        } else {
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify(oEntity));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name");
    }
    return oEntity;
}

function setExportDetails(entity, entityKeys, exportJobId) {
    for (var i = 0; i < entityKeys.length; i++) {
        var exportDetails = {};
        exportDetails.RecordId = entity;
        exportDetails.RecordType = entityKeys[i];
        exportDetails.ExportHeaderRef = exportJobId;
        updateExportDetalis(exportDetails);
    }
}

function updateUserAttribute(oJSONEntityData) {
    if (EntityObject1 !== undefined && EntityObject1 !== null) {
        var entityObject = EntityObject1.$get({
            ExportJobId: oJSONEntityData.ExportJobId
        });
        entityObject.ExportCompleteTime = oJSONEntityData.ExportCompleteTime;
        entityObject.ExportJobStatus = oJSONEntityData.ExportJobStatus;
        entityObject.ExportFile = oJSONEntityData.ExportFile;
        entityObject.$save();
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Export Completed Successfully"));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name=" + EntityObject);
    }
}

function getEntityvalue(entityName, entityKeys) {
    var viewFilterData = {};
    switch (entityName) {
        case "ApplicationUser":
            {
                viewFilterData.EntityObject = entityvalue.ApplicationUserObject;
                viewFilterData.EntityName = entityName;
                viewFilterData.Condition = [{
                    ColumnName: "UserId",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Abbreviation":
            {
                viewFilterData.EntityObject = entityvalue.AbbreviationObject;
                viewFilterData.EntityName = entityName;
                viewFilterData.Condition = [{
                    ColumnName: "AbbreviationName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Bom":
            {
                for (var pIndex = 0; pIndex < entityKeys.length; pIndex++) {
                    viewFilterData = {};
                    var pArray = entityKeys[pIndex].split("__");
                    viewFilterData.EntityName = entityName;
                    viewFilterData.EntityObject = entityvalue.BomObject;
                    finalCondition[pIndex] = getIndividualBomData(viewFilterData, pArray[0], pArray[1]);
                }
                break;
            }
        case "BomItem":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.BomItemObject;
                viewFilterData.Condition = [{
                    ColumnName: "BomItemName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Bmr":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.BmrObject;
                viewFilterData.Condition = [{
                    ColumnName: "BmrName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "BmrItem":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.BmrItemObject;
                viewFilterData.Condition = [{
                    ColumnName: "BmrItemName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Configuration":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.ConfigurationObject;
                viewFilterData.Condition = [{
                    ColumnName: "ConfigurationName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Certification":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.CertificationObject;
                viewFilterData.Condition = [{
                    ColumnName: "CertificationName",
                    Value: entityKeys
                }];
                viewFilterData.EntityObject = entityvalue.CertificationObject;
                finalCondition[0] = viewFilterData;
                break;
            }
        case "CheckList":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.CheckListObject;
                viewFilterData.Condition = [{
                    ColumnName: "CheckListName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                var viewFilterData1 = {};
                viewFilterData1.EntityName = "CheckListItems"
                viewFilterData1.EntityObject = entityvalue.CheckListItemsObject;
                viewFilterData1.Condition = [{
                    ColumnName: "CheckListName",
                    Value: entityKeys
                }];
                finalCondition[1] = viewFilterData1;
                break;
            }
        case "Formula":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.FormulaObject;
                viewFilterData.Condition = [{
                    ColumnName: "FormulaName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Shift":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.ShiftObject;
                viewFilterData.Condition = [{
                    ColumnName: "ShiftName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Customer":
            {
                for (var customerIndex = 0; customerIndex < entityKeys.length; customerIndex++) {
                    viewFilterData = {};
                    var customerArray = entityKeys[customerIndex].split("__");
                    viewFilterData.EntityName = entityName;
                    viewFilterData.EntityObject = entityvalue.CustomerObject;
                    finalCondition[customerIndex] = getIndividualCustomerData(viewFilterData, customerArray[0], customerArray[1]);
                }
                break;
            }
        case "Manufacturer":
            {
                for (var manufacturerIndex = 0; manufacturerIndex < entityKeys.length; manufacturerIndex++) {
                    viewFilterData = {};
                    var manufacturerArray = entityKeys[manufacturerIndex].split("__");
                    viewFilterData.EntityName = entityName;
                    viewFilterData.EntityObject = entityvalue.ManufacturerObject;
                    finalCondition[manufacturerIndex] = getIndividualManufacturerData(viewFilterData, manufacturerArray[0], manufacturerArray[1]);
                }
                break;
            }
        case "Supplier":
            {
                for (var supplierIndex = 0; supplierIndex < entityKeys.length; supplierIndex++) {
                    viewFilterData = {};
                    var supplierArray = entityKeys[supplierIndex].split("__");
                    viewFilterData.EntityName = entityName;
                    viewFilterData.EntityObject = entityvalue.SupplierObject;
                    finalCondition[supplierIndex] = getIndividualSupplierData(viewFilterData, supplierArray[0], supplierArray[1]);
                }
                break;
            }
        case "Transporter":
            {
                for (var transporterIndex = 0; transporterIndex < entityKeys.length; transporterIndex++) {
                    viewFilterData = {};
                    var transporterArray = entityKeys[transporterIndex].split("__");
                    viewFilterData.EntityName = entityName;
                    viewFilterData.EntityObject = entityvalue.TransporterObject;
                    finalCondition[transporterIndex] = getIndividualTransporterData(viewFilterData, transporterArray[0], transporterArray[1]);
                }
                break;
            }
        case "DataCollectionSet":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.DataCollectionSetObject;
                viewFilterData.Condition = [{
                    ColumnName: "DcsName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                var viewFilterData1 = {};
                viewFilterData1.EntityName = "DataCollectionSetAttribute"
                viewFilterData1.EntityObject = entityvalue.DataCollectionSetAttributeObject;
                viewFilterData1.Condition = [{
                    ColumnName: "DcsName",
                    Value: entityKeys
                }];
                finalCondition[1] = viewFilterData1;
                break;
            }
        case "ProcessDataSet":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.ProcessDataSetObject;
                viewFilterData.Condition = [{
                    ColumnName: "PdsName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                var viewFilterData1 = {};
                viewFilterData1.EntityName = "ProcessDataSetAttribute"
                viewFilterData1.EntityObject = entityvalue.ProcessDataSetAttributeObject;
                viewFilterData1.Condition = [{
                    ColumnName: "PdsName",
                    Value: entityKeys
                }];
                finalCondition[1] = viewFilterData1;
                break;
            }
        case "LineClearanceCheck":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.LineClearanceCheckObject;
                viewFilterData.Condition = [{
                    ColumnName: "LccName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                var viewFilterData1 = {};
                viewFilterData1.EntityName = "LineClearanceCheckAttribute"
                viewFilterData1.EntityObject = entityvalue.LineClearanceCheckAttributeObject;
                viewFilterData1.Condition = [{
                    ColumnName: "LccName",
                    Value: entityKeys
                }];
                finalCondition[1] = viewFilterData1;
                break;
            }
        case "YCR":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.YCRObject;
                viewFilterData.Condition = [{
                    ColumnName: "YcrName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                var viewFilterData1 = {};
                viewFilterData1.EntityName = "YCRAttribute"
                viewFilterData1.EntityObject = entityvalue.YCRAttributeObject;
                viewFilterData1.Condition = [{
                    ColumnName: "YcrName",
                    Value: entityKeys
                }];
                finalCondition[1] = viewFilterData1;
                break;
            }
        case "Pbom":
            {
                for (var pIndex = 0; pIndex < entityKeys.length; pIndex++) {
                    viewFilterData = {};
                    var pArray1 = entityKeys[pIndex].split("__");
                    viewFilterData.EntityName = entityName;
                    viewFilterData.EntityObject = entityvalue.PbomObject;
                    finalCondition[pIndex] = getIndividualPbomData(viewFilterData, pArray1[0], pArray1[1]);
                }
                break;
            }
        case "PbomItem":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.PbomItemObject;
                viewFilterData.Condition = [{
                    ColumnName: "PbomItemName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "PackingMaterial":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.PackingMaterialObject;
                viewFilterData.Condition = [{
                    ColumnName: "PackingMaterialName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Email":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.EmailObject;
                viewFilterData.Condition = [{
                    ColumnName: "EmailName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Equipment":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.EquipmentObject;
                viewFilterData.Condition = [{
                    ColumnName: "EquipmentName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "EquipmentCategory":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.EquipmentCategoryObject;
                viewFilterData.Condition = [{
                    ColumnName: "EquipmentCategoryName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "EProcedure":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.EProcedureObject;
                viewFilterData.Condition = [{
                    ColumnName: "EProcedureName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Factory":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.FactoryObject;
                viewFilterData.Condition = [{
                    ColumnName: "FactoryName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Groups":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.GroupsObject;
                viewFilterData.Condition = [{
                    ColumnName: "GroupName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Label":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.LabelObject;
                viewFilterData.Condition = [{
                    ColumnName: "LabelName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Industry":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.IndustryObject;
                viewFilterData.Condition = [{
                    ColumnName: "IndustryName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Operation":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.OperationObject;
                viewFilterData.Condition = [{
                    ColumnName: "OperationName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "PageDetails":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.PageDetailsObject;
                viewFilterData.Condition = [{
                    ColumnName: "PageDetailsName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Part":
            {
                for (var pIndex = 0; pIndex < entityKeys.length; pIndex++) {
                    viewFilterData = {};
                    var pArray = entityKeys[pIndex].split("__");
                    viewFilterData.EntityName = entityName;
                    viewFilterData.EntityObject = entityvalue.PartObject;
                    finalCondition[pIndex] = getIndividualPartData(viewFilterData, pArray[0], pArray[1]);
                }
                break;
            }
        case "Prefix":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.PrefixObject;
                viewFilterData.Condition = [{
                    ColumnName: "PrefixName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Privileges":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.PrivilegesObject;
                viewFilterData.Condition = [{
                    ColumnName: "PrivilegesName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "ProductionLine":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.ProductionLineObject;
                viewFilterData.Condition = [{
                    ColumnName: "ProductionLineName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "ReasonCodes":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.ReasonCodesObject;
                viewFilterData.Condition = [{
                    ColumnName: "ReasonCodesName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Roles":
            {
                viewFilterData.EntityObject = entityvalue.RolesObject;
                viewFilterData.EntityName = entityName;
                viewFilterData.Condition = [{
                    ColumnName: "RolesName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Rule":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.RuleObject;
                viewFilterData.Condition = [{
                    ColumnName: "RuleName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "WorkCenter":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.WorkCenterObject;
                viewFilterData.Condition = [{
                    ColumnName: "WorkCenterName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Workflow":
            {
                var viewFilterData1 = {};
                var viewFilterData2 = {};
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.WorkflowObject;
                viewFilterData.Condition = [{
                    ColumnName: "WorkflowName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                viewFilterData1.EntityName = "WorkflowDetails"
                viewFilterData1.EntityObject = entityvalue.WorkflowDetailsObject;
                viewFilterData1.Condition = [{
                    ColumnName: "WorkflowName",
                    Value: entityKeys
                }];
                finalCondition[1] = viewFilterData1;
                viewFilterData2.EntityName = "WorkflowStep"
                viewFilterData2.EntityObject = entityvalue.WorkflowStepObject;
                viewFilterData2.Condition = [{
                    ColumnName: "WorkflowNameParam.WorkflowName",
                    Value: entityKeys
                }];
                finalCondition[2] = viewFilterData2;
                break;
            }
        case "WorkInstruction":
            {
                viewFilterData.EntityObject = entityvalue.WorkInstructionObject;
                viewFilterData.EntityName = entityName;
                viewFilterData.Condition = [{
                    ColumnName: "WorkInstructionName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "UOM":
            {
                viewFilterData.EntityObject = entityvalue.UOMObject;
                viewFilterData.EntityName = entityName;
                viewFilterData.Condition = [{
                    ColumnName: "UOMName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Specification":
            {
                viewFilterData.EntityObject = entityvalue.SpecificationObject;
                viewFilterData.EntityName = entityName;
                viewFilterData.Condition = [{
                    ColumnName: "SpecificationName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "SamplingPlan":
            {
                viewFilterData.EntityObject = entityvalue.SamplingPlanObject;
                viewFilterData.EntityName = entityName;
                viewFilterData.Condition = [{
                    ColumnName: "SamplingPlanName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "OperationQC":
            {
                viewFilterData.EntityObject = entityvalue.OperationQCObject;
                viewFilterData.EntityName = entityName;
                viewFilterData.Condition = [{
                    ColumnName: "OperationName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "ProcessDataSetQC":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.ProcessDataSetQCObject;
                viewFilterData.Condition = [{
                    ColumnName: "PdsName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                var viewFilterData1 = {};
                viewFilterData1.EntityName = "ProcessDataSetQCAttribute"
                viewFilterData1.EntityObject = entityvalue.ProcessDataSetQCAttributeObject;
                viewFilterData1.Condition = [{
                    ColumnName: "PdsName",
                    Value: entityKeys
                }];
                finalCondition[1] = viewFilterData1;
                break;
            }
        case "YCRQC":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.YCRQCObject;
                viewFilterData.Condition = [{
                    ColumnName: "YcrName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                var viewFilterData1 = {};
                viewFilterData1.EntityName = "YCRQCAttribute"
                viewFilterData1.EntityObject = entityvalue.YCRQCAttributeObject;
                viewFilterData1.Condition = [{
                    ColumnName: "YcrName",
                    Value: entityKeys
                }];
                finalCondition[1] = viewFilterData1;
                break;
            }
        case "BmrQC":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.BmrQCObject;
                viewFilterData.Condition = [{
                    ColumnName: "BmrName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "DesignerHierarchy":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.DesignerHierarchyObject;
                viewFilterData.Condition = [{
                    ColumnName: "DesignerHierarchyName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        case "Project":
            {
                viewFilterData.EntityName = entityName;
                viewFilterData.EntityObject = entityvalue.ProjectObject;
                viewFilterData.Condition = [{
                    ColumnName: "ProjectName",
                    Value: entityKeys
                }];
                finalCondition[0] = viewFilterData;
                break;
            }
        default:
            break;
    }
    return finalCondition;
}

function getIndividualPartData(viewFilterData, partName, partRevision) {
    try {
        viewFilterData.Condition = [{
            ColumnName: "PartName",
            Value: partName,
            ConType: "and"
        }, {
            ColumnName: "PartRevision",
            Value: parseInt(partRevision),
            ConType: "and"
        }];
        return viewFilterData;
    } catch (exception) {
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Exception in Part:" + partName + partRevision));
    }
}

function getIndividualPbomData(viewFilterData, PbomName, PbomRevision) {
    try {
        viewFilterData.Condition = [{
            ColumnName: "PbomName",
            Value: PbomName,
            ConType: "and"
        }, {
            ColumnName: "PbomRevision",
            Value: parseInt(PbomRevision),
            ConType: "and"
        }];
        return viewFilterData;
    } catch (exception) {
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Exception in Pbom:" + PbomName + PbomRevision));
    }
}

function getIndividualBomData(viewFilterData, bomName, bomRevision) {
    try {
        viewFilterData.Condition = [{
            ColumnName: "BomName",
            Value: bomName,
            ConType: "and"
        }, {
            ColumnName: "BomRevision",
            Value: parseInt(bomRevision),
            ConType: "and"
        }];
        return viewFilterData;
    } catch (exception) {
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Exception in Bom:" + bomName + bomRevision));
    }
}

function getIndividualCustomerData(viewFilterData, customerName, addressType) {
    try {
        viewFilterData.Condition = [{
            ColumnName: "CustomerName",
            Value: customerName,
            ConType: "and"
        }, {
            ColumnName: "AddressType",
            Value: addressType,
            ConType: "and"
        }];
        return viewFilterData;
    } catch (exception) {
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Exception in Customer:" + customerName + addressType));
    }
}

function getIndividualManufacturerData(viewFilterData, manufacturerName, addressType) {
    try {
        viewFilterData.Condition = [{
            ColumnName: "ManufacturerName",
            Value: manufacturerName,
            ConType: "and"
        }, {
            ColumnName: "AddressType",
            Value: addressType,
            ConType: "and"
        }];
        return viewFilterData;
    } catch (exception) {
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Exception in Manufacturer:" + manufacturerName + addressType));
    }
}

function getIndividualSupplierData(viewFilterData, supplierName, addressType) {
    try {
        viewFilterData.Condition = [{
            ColumnName: "SupplierName",
            Value: supplierName,
            ConType: "and"
        }, {
            ColumnName: "AddressType",
            Value: addressType,
            ConType: "and"
        }];
        return viewFilterData;
    } catch (exception) {
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Exception in Supplier:" + supplierName + addressType));
    }
}

function getIndividualTransporterData(viewFilterData, transporterName, addressType) {
    try {
        viewFilterData.Condition = [{
            ColumnName: "TransporterName",
            Value: transporterName,
            ConType: "and"
        }, {
            ColumnName: "AddressType",
            Value: addressType,
            ConType: "and"
        }];
        return viewFilterData;
    } catch (exception) {
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Exception in Transporter:" + transporterName + addressType));
    }
}