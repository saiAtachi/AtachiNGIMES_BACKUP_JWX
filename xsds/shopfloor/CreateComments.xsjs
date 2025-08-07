var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var entity = null;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var CommentObject = XSDS.$importEntity(schemaName, cdsName + "Comments", {
            CommentId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::CommentId\""
            }
        });
        var UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit");
        var ContextObject = XSDS.$importEntity(schemaName, cdsName + "Context");
        //createComments(oJSONEntityData);
        if (CommentObject !== undefined && CommentObject !== null) {
            var creationTime = new Date();
            var entityObject = {};
            entityObject.Comment = oJSONEntityData.Comment;
            entityObject.CreationTime = creationTime;
            entityObject.ContextObj = ContextObject.$get({
                ContextId: oJSONEntityData.ContextObj
            });
            entityObject.ContextSpecific = oJSONEntityData.ContextSpecific;
            entityObject.CollectedAt = oJSONEntityData.CollectedAt;
            entityObject.UnitKey = UnitObject.$get({
                UnitKey: oJSONEntityData.UnitKey
            });;
            entity = new CommentObject(entityObject);
            entity.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(creationTime.toDateString()));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + CommentObject);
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