function preventDeleteAndModify(designerObject, entityKey) {
    try {
        var object = designerObject.$get(entityKey)
        if (object !== null) {
            object.ModificationAllowed = "FALSE";
            object.DeletionAllowed = "FALSE";
            object.$save();
        }
    } catch (exception) {
        throw "Exception in preventDeleteAndModify function" + exception.message;
    }
}

function preventDeleteAndModifyWithObject(designerRuntimeObject) {
    try {
        if (designerRuntimeObject !== null) {
            designerRuntimeObject.ModificationAllowed = "FALSE";
            designerRuntimeObject.DeletionAllowed = "FALSE";
            designerRuntimeObject.$save();
        }
    } catch (exception) {
        throw "Exception in preventDeleteAndModify function" + exception.message;
    }
}