var responseBody = "";
var appReqFrom = "";
var EquipmentDefectsInsertObject = "";
var schemaName = "";
var cdsName = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

function insertProblemReport() {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var euipmentID = viewData.euipmentID;
    var reasonCdName = viewData.reasonCodeName;
    var sessnUserId = viewData.sessionUserId;
    var comments = viewData.comments;
    var updaterecord = EquipmentDefectsInsertObject.$find({
        EquipmentName: euipmentID
    }, {
        ReasonCodeName: reasonCdName
    })
    updaterecord.Status = 'Closed'
    updaterecord.ClosedUserID = sessnUserId;
    updaterecord.CloseTime = new Date();
    updaterecord.Comments = comments;
    updaterecord.$save();
}

function insertSolution() {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var prblmDesc = viewData.problemDescription;
        var prblmDetails = viewData.problemDetails;
        var prblmStatus = viewData.status;
        var sessnUserId = viewData.sessionUserId;
        var prblmCmts = viewData.problemComments;
        var temp_resp = '';
        var temp_ticketId = '';
        var SltnInsertObject = {};
        SltnInsertObject.TicketID = parseInt(prblmDetails);
        SltnInsertObject.Discription = prblmDesc;
        SltnInsertObject.Comments = prblmCmts;
        SltnInsertObject.Status = prblmStatus;
        SltnInsertObject.ResolvedBy = sessnUserId;
        SltnInsertObject.ResolvedDateTime = new Date();
        var newHistoryEntity = new SolutionInsertObject(SltnInsertObject);
        newHistoryEntity.$save();
        var conn = $.hdb.getConnection();
        sessnUserId = "'" + sessnUserId + "'";
        var query = 'select * from  ' + schemaName + '."' + schemaName + '::' + cdsName + 'TempAttachments" where "SessionUserId"=' + sessnUserId;
        var rs = conn.executeQuery(query);
        var bodyAtt = [];
        if (rs != null && rs.length > 0) {
            for (var i = 0; i < rs.length; i++) {
                bodyAtt[i] = rs[i];
            }
            for (var i = 0; i < bodyAtt.length; i++) {
                var sltnAttObject = {};
                sltnAttObject.SolutionIDKey = SolutionInsertObject.$get({
                    SolutionID: newHistoryEntity.SolutionID
                });
                sltnAttObject.Attachment = bodyAtt[i].Attachment;
                sltnAttObject.FileName = bodyAtt[i].FileName;
                sltnAttObject.FileType = bodyAtt[i].FileType;
                var newAttachEntity = new SolutionAttachInsertObject(sltnAttObject);
                newAttachEntity.$save();
            }
        }
        temp_resp = temp_resp + " before del" + sessnUserId + "  ";
        var deletDuery = 'delete from  "' + schemaName + '"."' + schemaName + '::' + cdsName + 'TempAttachments" where "SessionUserId"=' + sessnUserId;
        conn.executeUpdate(deletDuery);
        conn.commit();
        temp_resp = temp_resp + " after del" + " test sp " + deletDuery;
    }
    $.response.setBody("test");
}

function updateSolution() {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var prblmDesc = viewData.problemDescription;
        var prblmDetails = viewData.problemDetails;
        //var prblmType = $.request.parameters.get('problemType');
        var prblmStatus = viewData.status;
        var sessnUserId = viewData.sessionUserId;
        var prblmCmts = viewData.problemComments;
        var soltnID = viewData.solID;
        var temp_resp = '';
        var temp_ticketId = '';
        var SltnInsertObject = SolutionInsertObject.$find({
            SolutionID: parseInt(soltnID)
        });
        SltnInsertObject.TicketID = parseInt(prblmDetails);
        SltnInsertObject.Discription = prblmDesc;
        //SltnInsertObject.Attachment  = 
        SltnInsertObject.Comments = prblmCmts;
        SltnInsertObject.ResolvedBy = sessnUserId;
        SltnInsertObject.ResolvedDateTime = new Date();
        if (btnClickd != null && btnClickd != undefined && btnClickd != '' && btnClickd == 'ApproveSolution') {
            SltnInsertObject.Status = 'Resolved';
            SltnInsertObject.ApprovedBy = sessnUserId;
            SltnInsertObject.ApprovedDateTime = new Date();
        } else {
            SltnInsertObject.Status = prblmStatus;
            SltnInsertObject.ApprovedBy = '';
            SltnInsertObject.ApprovedDateTime = '';
        }
        SltnInsertObject.$save();
        var conn = $.hdb.getConnection();
        sessnUserId = "'" + sessnUserId + "'";
        var query = 'select * from  "' + schemaName + '"."' + schemaName + '::' + cdsName + 'TempAttachments" where "SessionUserId"=' + sessnUserId;
        var rs = conn.executeQuery(query);
        var bodyAtt = [];
        if (rs != null && rs.length > 0) {
            for (var i = 0; i < rs.length; i++) {
                bodyAtt[i] = rs[i];
            }
            for (var i = 0; i < bodyAtt.length; i++) {
                var sltnAttObject = {};
                sltnAttObject.SolutionIDKey = SolutionInsertObject.$get({
                    SolutionID: SltnInsertObject.SolutionID
                });
                sltnAttObject.Attachment = bodyAtt[i].Attachment;
                sltnAttObject.FileName = bodyAtt[i].FileName;
                sltnAttObject.FileType = bodyAtt[i].FileType;
                var newAttachEntity = new SolutionAttachInsertObject(sltnAttObject);
                newAttachEntity.$save();
            }
        }
        temp_resp = temp_resp + " before del" + sessnUserId + "  ";
        var deletDuery = 'delete from  "' + schemaName + '"."' + schemaName + '::' + cdsName + 'TempAttachments" where "SessionUserId"=' + sessnUserId;
        conn.executeUpdate(deletDuery);
        conn.commit();
        temp_resp = temp_resp + " after del" + " test sp " + deletDuery;
    }
    $.response.setBody("test");
}

function DeleteAttachment() {
    var slctedId = $.request.parameters.get('slctdId');
    var tesres = 'In DeleteAttachments ' + slctedId;
    if (appReqFrom != null && appReqFrom != '' && appReqFrom != undefined && appReqFrom == 'updateForm') {
        var discardObj = AttachInsertObject.$get({
            AttachmentID: slctedId
        });
        if (discardObj !== null) {
            tesres = tesres + " In updaForm discard";
            discardObj.$discard();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(" Object Deleted Successfully "));
        }
    } else {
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
    }
    $.response.setBody(JSON.stringify("1 " + tesres));
}

function updateProblem() {
    // Added code for attachments -- start
    try {
        var jsonObj = getFile();
        if (jsonObj.FileName !== "") {
            //new 
            var attachInsertObject = {};
            attachInsertObject.Attachment = jsonObj.FileData;
            attachInsertObject.FileName = jsonObj.FileName;
            attachInsertObject.FileType = jsonObj.FileType;
            attachInsertObject.SessionUserId = jsonObj.sessinUsrId;
            var newHistoryEntity = new ReportProblemInserAttachObj(attachInsertObject);
            newHistoryEntity.$save();
            $.response.status = $.net.http.CREATED;
            responseBody = JSON.stringify("File uploaded successfully. ");
            $.response.setBody(responseBody);
            // new end
        }
    } catch (exception) {
        responseBody = responseBody + 'PARAMETER= 2 and Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    // Adde code for attachments -- end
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
    rpcmtInsertObject.TicketID = ReportProblemInsertObject.$get({
        TicketID: parseInt(TicketID)
    });
    rpcmtInsertObject.Comments = addCmts;
    rpcmtInsertObject.UpdatedBy = sessnUserId;
    rpcmtInsertObject.UpdatedDateTime = new Date();
    var newCmtsObj = new RPCmtsInsertObject(rpcmtInsertObject);
    newCmtsObj.$save();
    //Saving attachments -- end
    responseMsg = responseMsg + "After insert:";
    $.response.setBody(responseMsg);
}

function getFile() {
    var ticketAttachJson = {};
    try {
        var contents = null;
        var fileName = "";
        var type = "";
        var sessinUsrId = "";
        var i;
        for (i = 0; i < $.request.entities.length; i++) {
            fileName = isFileUploaderEntity($.request.entities[i]);
            if (fileName !== null && fileName !== undefined) {
                type = $.request.entities[i].contentType;
                contents = $.request.entities[i].body.asArrayBuffer();
                break;
            }
        }
        for (i = 0; i < $.request.parameters.length; ++i) {
            if ($.request.parameters[i].name == "sessionUserId") {
                sessinUsrId = $.request.parameters[i].value;
                break;
            }
        }
        ticketAttachJson.FileType = type;
        ticketAttachJson.FileData = contents;
        ticketAttachJson.FileName = fileName;
        ticketAttachJson.sessinUsrId = sessinUsrId;
    } catch (e) {
        throw "Failed to upload file: EXCEPTION=" + e.message;
    }
    return ticketAttachJson;
}
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    schemaName = viewData.schemaName;
    cdsName = viewData.cdsName;
    EquipmentDefectsInsertObject = XSDS.$importEntity(schemaName, cdsName + "EquipmentDefects", {
        LogID: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::EquipmentDefectsLogId\""
        }
    });
    var responseMsg = 'responseMsg';
    var btnClickd = 'submitProblem';
    responseMsg = responseMsg + "responseMsg1: ";
    $.response.setBody(responseMsg);
    if (btnClickd !== undefined && btnClickd != null) {
        switch (btnClickd) {
            case "submitProblem":
                insertProblemReport();
                break;
            default:
                $.respons.status = $.net.http.BAD_REQUEST;
                $.response.setBody('Invalid Command');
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