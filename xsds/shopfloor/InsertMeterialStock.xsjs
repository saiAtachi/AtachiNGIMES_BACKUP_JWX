var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var schemaName 				  = "";
var cdsName 				  = "";
var ReportProblemInsertObject = "";
var AttachDeleteObject        = "";
var AttachInsertObject		  = "";

function insertProblemReport() {
    var prblmDesc = $.request.parameters.get('problemDescription');
    var prblmDetails = $.request.parameters.get('problemDetails');
    var prblmType = $.request.parameters.get('problemType');
    var prblmPriority = $.request.parameters.get('priority');
    var sessnUserId = $.request.parameters.get('sessionUserId');
    var prblmCmts = $.request.parameters.get('problemComments');
    var temp_resp = '';
    var temp_ticketId = '';
    var rprtPrblmInsertObject = {};
    rprtPrblmInsertObject.ProblemRaisedBy = sessnUserId;
    rprtPrblmInsertObject.ProblemDescription = prblmDesc;
    rprtPrblmInsertObject.Priority = prblmPriority;
    rprtPrblmInsertObject.Status = 'Open';
    rprtPrblmInsertObject.ProblemDetails = prblmDetails;
    rprtPrblmInsertObject.ResolvedBy = 'test';
    rprtPrblmInsertObject.ResolvedDateTime = '';
    rprtPrblmInsertObject.ProblemRaisedDateTime = new Date();
    rprtPrblmInsertObject.ProjectIDKey = 12345;
    rprtPrblmInsertObject.ProblemType = prblmType;
    var newHistoryEntity = new ReportProblemInsertObject(rprtPrblmInsertObject);
    newHistoryEntity.$save();
    temp_ticketId = newHistoryEntity.TicketID;
    responseBody = "";
    var rpcmtInsertObject = {};
    rpcmtInsertObject.TicketID = temp_ticketId;
    rpcmtInsertObject.Comments = prblmCmts;
    rpcmtInsertObject.UpdatedBy = sessnUserId;
    rpcmtInsertObject.UpdatedDateTime = new Date();
    var newCmtsObj = new RPCmtsInsertObject(rpcmtInsertObject);
    newCmtsObj.$save();
    var conn = $.hdb.getConnection();
    sessnUserId = "'" + sessnUserId + "'";
    var query = 'select * from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'TempAttachments" where "SessionUserId"=' + sessnUserId;
    var rs = conn.executeQuery(query);
    var bodyAtt = [];
    for (var i = 0; i < rs.length; i++) {
        bodyAtt[i] = rs[i];
    }
    for (var i = 0; i < bodyAtt.length; i++) {
        var rprtPrblmAttObject = {};
        rprtPrblmAttObject.TicketIDKey = ReportProblemInsertObject.$get({
            TicketID: newHistoryEntity.TicketID
        });
        rprtPrblmAttObject.Attachment = bodyAtt[i].Attachment;
        rprtPrblmAttObject.FileName = bodyAtt[i].FileName;
        rprtPrblmAttObject.FileType = bodyAtt[i].FileType;
        var newAttachEntity = new AttachInsertObject(rprtPrblmAttObject);
        newAttachEntity.$save();
    }
    temp_resp = temp_resp + " before del" + sessnUserId + "  ";
    var deletDuery = 'delete from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'TempAttachments" where "SessionUserId"=' + sessnUserId;
    conn.executeUpdate(deletDuery);
    conn.commit();
    temp_resp = temp_resp + " after del" + " test sp " + deletDuery;
    $.response.setBody(temp_resp);
}

function DeleteAttachment() {
    var slctedId = $.request.parameters.get('slctdId');
    var tesres = 'In DeleteAttachments ' + slctedId;
    if (AttachDeleteObject !== undefined && AttachDeleteObject !== null) {
        tesres = tesres + " In side if";
        var oEntity = AttachDeleteObject.$get({
            AttachmentID: slctedId
        });
        if (oEntity !== null) {
            tesres = tesres + " In side discard";
            oEntity.$discard();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Object Deleted Successfully==> "));
        }
        tesres = tesres + " After if";
        $.response.setBody(JSON.stringify(tesres));
    }
    $.response.setBody(JSON.stringify("1 " + tesres));
}

function updateProblem() {
    var sessnUserId = $.request.parameters.get('sessionUserId');
    var addCmts = $.request.parameters.get('addComments');
    var TicketID = $.request.parameters.get('ticketNum');
    var prevCmnt = $.request.parameters.get('previousCmnts');
    var pType = $.request.parameters.get('pType');
    var prirtyVal = $.request.parameters.get('prirtyVal');
    var pSttus = $.request.parameters.get('pSttus');
    var cmmntTicketID = null;
    responseMsg = responseMsg + "responseMsg5: " + sessnUserId + "  " + addCmts + "  " + TicketID;
    $.response.setBody(responseMsg);
    var prblmInsertObj = ReportProblemInsertObject.$find({
        TicketID: TicketID
    });
    prblmInsertObj.Priority = prirtyVal;
    prblmInsertObj.ProblemType = pType;
    prblmInsertObj.Status = pSttus;
    prblmInsertObj.$save();
    responseMsg = responseMsg + "Entered into else part:";
    var rpcmtInsertObject = {};
    rpcmtInsertObject.TicketID = parseInt(TicketID);
    rpcmtInsertObject.Comments = addCmts;
    rpcmtInsertObject.UpdatedBy = sessnUserId;
    rpcmtInsertObject.UpdatedDateTime = new Date();
    var newCmtsObj = new RPCmtsInsertObject(rpcmtInsertObject);
    newCmtsObj.$save();
    responseMsg = responseMsg + "After insert:";
    $.response.setBody(responseMsg);
}
try {
    var body = $.request.body;
    var viewData 	= JSON.parse(body.asString());
    schemaName 		= viewData.schemaName;
    cdsName 		= viewData.cdsName;
    
     ReportProblemInsertObject = XSDS.$importEntity(schemaName, cdsName+"TicketDetails", {
        TicketID: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemTicketID\""
        }
    });
     AttachDeleteObject = XSDS.$importEntity(schemaName, cdsName+"TempAttachments", {}, {
        $schemaName: schemaName
    });
    AttachInsertObject = XSDS.$importEntity(schemaName,cdsName+"Attachments", {
        AttachmentID: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemAttachments\""
        }
    });

    var responseMsg = 'responseMsg';
    var partMasterKeyV = $.request.parameters.get('partMasterKeyVal');
    var useridV = $.request.parameters.get('useridVal');
    var conn = $.hdb.getConnection();
    var query = 'select * from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'MaterialMaster" where "PartMasterKey"=' + partMasterKeyV;
    var rs = conn.executeQuery(query);
    var PartMasterObject = XSDS.$importEntity(schemaName, cdsName+"MaterialMaster", {
        PartMasterKey: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::MaterialMaster\""
        }
    });
    if (rs.length > 0) {
        for (var i = 0; i < rs.length; i++) {
            var rprtPrblmAttObject = {};
            rprtPrblmAttObject.TicketIDKey = ReportProblemInsertObject.$get({
                TicketID: newHistoryEntity.TicketID
            });
            rprtPrblmAttObject.Attachment = rs[i].Attachment;
            rprtPrblmAttObject.FileName = rs[i].FileName;
            rprtPrblmAttObject.FileType = rs[i].FileType;
            var newAttachEntity = new AttachInsertObject(rprtPrblmAttObject);
            newAttachEntity.$save();
        }
    }
    var temp_resp = '';
    var temp_ticketId = '';
    var stockInsertObject = {};
    stockInsertObject.ProblemRaisedBy = sessnUserId;
    stockInsertObject.ProblemDescription = prblmDesc;
    stockInsertObject.Priority = prblmPriority;
    stockInsertObject.Status = 'Open';
    stockInsertObject.ProblemDetails = prblmDetails;
    stockInsertObject.ResolvedBy = 'test';
    stockInsertObject.ResolvedDateTime = '';
    stockInsertObject.ProblemRaisedDateTime = new Date();
    stockInsertObject.ProjectIDKey = 12345;
    stockInsertObject.ProblemType = prblmType;
    var newHistoryEntity = new ReportProblemInsertObject(stockInsertObject);
    newHistoryEntity.$save();
    temp_ticketId = newHistoryEntity.TicketID;
    responseBody = "";
    var rpcmtInsertObject = {};
    rpcmtInsertObject.TicketID = temp_ticketId;
    rpcmtInsertObject.Comments = prblmCmts;
    rpcmtInsertObject.UpdatedBy = sessnUserId;
    rpcmtInsertObject.UpdatedDateTime = new Date();
    var newCmtsObj = new RPCmtsInsertObject(rpcmtInsertObject);
    newCmtsObj.$save();
    var conn = $.hdb.getConnection();
    sessnUserId = "'" + sessnUserId + "'";
    var query = 'select * from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'TempAttachments" where "SessionUserId"=' + sessnUserId;
    var rs = conn.executeQuery(query);
    var bodyAtt = [];
    for (var i = 0; i < rs.length; i++) {
        bodyAtt[i] = rs[i];
    }
    for (var i = 0; i < bodyAtt.length; i++) {
        var rprtPrblmAttObject = {};
        rprtPrblmAttObject.TicketIDKey = ReportProblemInsertObject.$get({
            TicketID: newHistoryEntity.TicketID
        });
        rprtPrblmAttObject.Attachment = bodyAtt[i].Attachment;
        rprtPrblmAttObject.FileName = bodyAtt[i].FileName;
        rprtPrblmAttObject.FileType = bodyAtt[i].FileType;
        var newAttachEntity = new AttachInsertObject(rprtPrblmAttObject);
        newAttachEntity.$save();
    }
    temp_resp = temp_resp + " before del" + sessnUserId + "  ";
    var deletDuery = 'delete from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'TempAttachments" where "SessionUserId"=' + sessnUserId;
    conn.executeUpdate(deletDuery);
    conn.commit();
    temp_resp = temp_resp + " after del" + " test sp " + deletDuery;
    $.response.setBody(temp_resp);
    responseMsg = responseMsg + "responseMsg1: ";
    $.response.setBody(responseMsg);
   
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}