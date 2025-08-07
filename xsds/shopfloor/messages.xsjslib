try {
    var errorMessages = "";
    var constants = {
        'PART_NOT_EXIST': 'Part Number not exist',
        'FACTORY_NOT_EXIST': 'Factory Name not exist',
        'PRODUCTION_LINE_NOT_EXIST': 'Productionline Name not exist',
        'EQUIPMENT_NAME_NOT_EXIST': 'Equipment Name not exist',
        'OPERATION_NAME_NOT_EXIST': 'Operation Name not exist',
        'WORKFLOW_NAME_NOT_EXIST': 'WorkFlow Name not exist',
        'CUSTOMER_NOT_EXIST': 'Customer not exist',
        'BOM_NOT_EXIST': 'Bom not exist',
        'CONTEXT_ID_NOT_EXIST': 'Context id not exist',
    };
} catch (exception) {
    throw "Exception Messages lib=" + exception.message;
}

function ContextObject(schemaName, cdsName) {
	 
    try {
    	var  ContextObject = XSDS.$importEntity(schemaName, cdsName + "Context", {
            ContextId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::CreateContextId\""
            }
        });
    	return ContextObject;
    } catch (exception) {
        throw exception.message;
    } finally {}
    
}

function WorkflowObject(schemaName, cdsName) {

    try {
        var WorkflowObject = XSDS.$importEntity(schemaName, cdsName + "Workflow", {}, {
            $schemaName: schemaName
        });
        return WorkflowObject;
    } catch (exception) {
        throw exception.message;
    }
    
}


function getError(context, name) {
    return context + " : " + constants[name];
}

function isWorkflowExist(workFlowName, schemaName, cdsName) {
    try {
        var WorkflowObject = XSDS.$importEntity(schemaName, cdsName + "Workflow", {}, {
            $schemaName: schemaName
        });
        var instance = WorkflowObject.$get({
            WorkflowName: workFlowName
        });
        return instance.WorkflowName;
    } catch (exception) {
        throw exception.message;
    }
}

function isOperationExist(operationName, schemaName, cdsName) {
    try {
        var OperationObject = XSDS.$importEntity(schemaName, cdsName + "Operation", {}, {
            $schemaName: schemaName
        });
        var instance = OperationObject.$get({
            OperationName: operationName
        });
        return instance.OperationName;
    } catch (exception) {
        throw exception.message;
    }
}

function isEquipmentExist(equipmentName, schemaName, cdsName) {
    try {
        var EquipmentObject = XSDS.$importEntity(schemaName, schemaName + "Equipment", {}, {
            $schemaName: schemaName
        });
        var instance = EquipmentObject.$get({
            EquipmentName: equipmentName
        });
        return instance.EquipmentName;
    } catch (exception) {
        throw exception.message;
    }
}

function isProductionLineExist(productionLine, schemaName, cdsName) {
    try {
        var ProductionLineObject = XSDS.$importEntity(schemaName, cdsName + "ProductionLine", {}, {
            $schemaName: schemaName
        });
        var instance = ProductionLineObject.$get({
            ProductionLineName: productionLine
        });
        return instance.ProductionLineName;
    } catch (exception) {
        throw exception.message;
    } finally {}
}

function isFactoryExist(factoryName, schemaName, cdsName) {
    try {
        var FactoryObject = XSDS.$importEntity(schemaName, cdsName + "Factory", {}, {
            $schemaName: schemaName
        });
        var instance = FactoryObject.$get({
            FactoryName: factoryName
        });
        return instance.FactoryName;
    } catch (exception) {
        throw exception.message;
    } finally {}
}

function isCustomerExist(customerName, addressType, schemaName, cdsName) {
    try {
        var CustomerObject = XSDS.$importEntity(schemaName, cdsName + "Customer", {}, {
            $schemaName: schemaName
        });
        var instance = CustomerObject.$get({
            CustomerName: customerName,
            AddressType: addressType
        });
        return instance.CustomerName + "__" + instance.AddressType;
    } catch (exception) {
        throw exception.message;
    } finally {}
}

function isPartExist(partNumber, partRevision, schemaName, cdsName) {
    try {
        var PartObject = XSDS.$importEntity(schemaName, cdsName + "Part", {}, {
            $schemaName: schemaName
        });
        var instance = PartObject.$get({
            PartName: partNumber,
            PartRevision: parseInt(partRevision)
        });
        return instance.PartName + "__" + instance.PartRevision;
    } catch (exception) {
        throw exception.message;
    } finally {}
}

function isBomExist(bomNumber, bomRevision, schemaName, cdsName) {
    try {
        var PartObjectbom = XSDS.$importEntity(schemaName, cdsName + "Part", {}, {
            $schemaName: schemaName
        });
        var instance = PartObjectbom.$get({
            BomName: bomNumber,
            BomRevision: parseInt(bomRevision)
        });
        return instance.BomName + "__" + instance.BomRevision;
    } catch (exception) {
        throw exception.message;
    } finally {}
}

function isContextExist(ContextId, schemaName, cdsName) {
    try {
        var ContextObject = XSDS.$importEntity(schemaName, schemaName + "Context", {
            ContextId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::CreateContextId\""
            }
        });
        var instance = ContextObject.$get({
            ContextId: ContextId
        });
        return instance.ContextId;
    } catch (exception) {
        throw exception.message;
    } finally {}
}

function validateParameters(validationJSON,schemaName,cdsName) {
    var returnValue = "";
    for (var index = 0; index < validationJSON.params.length; index++) {
        var currentObj = validationJSON.params[index];
        switch (currentObj.conditionText) {
            case "DOES_PART_EXIST":
                returnValue = isPartExist(currentObj.p1, currentObj.p2,schemaName,cdsName);
                if (returnValue != currentObj.p1 + "__" + currentObj.p2) errorMessages = errorMessages + getError(currentObj.context + " : " + currentObj.p1 + "__" + currentObj.p2 + ",Error:" + returnValue, "PART_NOT_EXIST");
                break;
            case "DOES_BOM_EXIST":
                returnValue = isBomExist(currentObj.p1, currentObj.p2,schemaName,cdsName);
                if (returnValue != currentObj.p1 + "__" + currentObj.p2) errorMessages = errorMessages + getError(currentObj.context + " : " + currentObj.p1 + "__" + currentObj.p2 + ",Error:" + returnValue, "BOM_NOT_EXIST");
                break;
            case "DOES_FACTORY_EXIST":
                returnValue = isFactoryExist(currentObj.p1,schemaName,cdsName);
                if (returnValue != currentObj.p1) errorMessages = errorMessages + getError(currentObj.context + " : " + currentObj.p1 + ",Error:" + returnValue, "FACTORY_NOT_EXIST");
                break;
            case "DOES_CUSTOMER_EXIST":
                returnValue = isCustomerExist(currentObj.p1, currentObj.p2,schemaName,cdsName);
                if (returnValue != currentObj.p1 + "__" + currentObj.p2) errorMessages = errorMessages + getError(currentObj.context + " : " + currentObj.p1 + "__" + currentObj.p2 + ",Error:" + returnValue, "CUSTOMER_NOT_EXIST");
                break;
            case "DOES_PRODUCTION_LINE_EXIST":
                returnValue = isProductionLineExist(currentObj.p1,schemaName,cdsName);
                if (returnValue != currentObj.p1) errorMessages = errorMessages + getError(currentObj.context + " : " + currentObj.p1 + ",Error:" + returnValue, "PRODUCTION_LINE_NOT_EXIST");
                break;
            case "DOES_EQUIPMENT_EXIST":
                returnValue = isEquipmentExist(currentObj.p1,schemaName,cdsName);
                if (returnValue != currentObj.p1) errorMessages = errorMessages + getError(currentObj.context + " : " + currentObj.p1 + ",Error:" + returnValue, "EQUIPMENT_NAME_NOT_EXIST");
                break;
            case "DOES_OPERATION_EXIST":
                returnValue = isOperationExist(currentObj.p1,schemaName,cdsName);
                if (returnValue != currentObj.p1) errorMessages = errorMessages + getError(currentObj.context + " : " + currentObj.p1 + ",Error:" + returnValue, "OPERATION_NAME_NOT_EXIST");
                break;
            case "DOES_WORKFLOW_EXIST":
                returnValue = isWorkflowExist(currentObj.p1,schemaName,cdsName);
                if (returnValue != currentObj.p1) errorMessages = errorMessages + getError(currentObj.context + " : " + currentObj.p1 + ",Error:" + returnValue, "WORKFLOW_NAME_NOT_EXIST");
                break;
            case "DOES_CONTEXT_EXIST":
                returnValue = isContextExist(currentObj.p1,schemaName,cdsName);
                if (returnValue != currentObj.p1) errorMessages = errorMessages + getError(currentObj.context + " : " + currentObj.p1 + ",Error:" + returnValue, "CONTEXT_ID_NOT_EXIST");
                break;
        }
    }
    return errorMessages;
}

function createValidationObject(context, conditionText, param1, param2) {
    this.context = context;
    this.conditionText = conditionText;
    this.p1 = param1;
    this.p2 = param2;
}