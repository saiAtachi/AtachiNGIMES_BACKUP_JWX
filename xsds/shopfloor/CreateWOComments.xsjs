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
        var cdsName    = viewData.cdsName;
        
        var CommentObject = XSDS.$importEntity(schemaName, cdsName+"WOApprovalComments", {
            CommentId: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::WOApprovalCommentId\""
            }
        });
        var WOAHObject = XSDS.$importEntity(schemaName, cdsName+"WorkOrderApprovalStatus");
        var ContextObject = XSDS.$importEntity(schemaName, cdsName+"Context");
        
        if (CommentObject !== undefined && CommentObject !== null) {
            var entityObject = {};
            entityObject.Comment = oJSONEntityData.Comment;
            entityObject.CreationTime = new Date();
            entityObject.ContextObj = ContextObject.$get({
                ContextId: oJSONEntityData.ContextId
            });
            entityObject.WOAH = WOAHObject.$get({
                SequenceId: oJSONEntityData.SequenceId
            });;
            entity = new CommentObject(entityObject);
            entity.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(entityObject.CreationTime));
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
} finally {
	
}