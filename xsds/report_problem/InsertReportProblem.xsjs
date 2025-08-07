var responseBody = "";
var appReqFrom = "";
var testSeq = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var schemaName = "";
var cdsName = "";
var ReportProblemInsertObject = "";
var SolutionInsertObject = "";
var AttachDeleteObject = "";
var AttachInsertObject = "";
var SolutionAttachInsertObject = "";
var SolutionHistoryObject = "";

function getNextKey(sequenceName) {
    var conn = $.db.getConnection();
    conn.prepareStatement("SET SCHEMA \""+schemaName+"\"").execute();
    var pstmt = null;
    pstmt = conn.prepareStatement('SELECT \"'+schemaName+'\".\"'+schemaName+'.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
    var keyValue = '';
    var rs = null;
    if (pstmt != null) {
        rs = pstmt.executeQuery();
        if (rs.next()) {
            keyValue = rs.getInteger(1);
        }
    } else {
        keyValue = 0;
    }
    rs.close();
    pstmt.close();
    return keyValue;
}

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
    rprtPrblmInsertObject.ResolvedBy = ' ';
    rprtPrblmInsertObject.ResolvedDateTime = '';
    rprtPrblmInsertObject.ProblemRaisedDateTime = new Date();
    rprtPrblmInsertObject.ProjectIDKey = 12345;
    rprtPrblmInsertObject.ProblemType = prblmType;
    rprtPrblmInsertObject.Comments = prblmCmts;
    var newHistoryEntity = new ReportProblemInsertObject(rprtPrblmInsertObject);
    newHistoryEntity.$save();
    temp_ticketId = newHistoryEntity.TicketID;
    responseBody = "";
    // Inserting into ProblemComments table - begin
    var rpcmtInsertObject = {};
    rpcmtInsertObject.TicketID = ReportProblemInsertObject.$get({
        TicketID: newHistoryEntity.TicketID
    });
    rpcmtInsertObject.Comments = prblmCmts;
    rpcmtInsertObject.UpdatedBy = sessnUserId;
    rpcmtInsertObject.UpdatedDateTime = new Date();
    var newCmtsObj = new RPCmtsInsertObject(rpcmtInsertObject);
    newCmtsObj.$save();
    // Inserting into ProblemComments table - end
    var conn = $.hdb.getConnection();
    sessnUserId = "'" + sessnUserId + "'";
    var query = 'select * from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'TempAttachments" where "SessionUserId"=' + sessnUserId;
    var rs = conn.executeQuery(query);
    var bodyAtt = [];
    if (rs != null && rs.length > 0) {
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
    }
    temp_resp = temp_resp + " before del" + sessnUserId + "  ";
    var deletDuery = 'delete from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'TempAttachments" where "SessionUserId"=' + sessnUserId;
    conn.executeUpdate(deletDuery);
    conn.commit();
    temp_resp = temp_resp + " after del" + " test sp " + deletDuery;
    $.response.setBody(temp_resp);
}

function insertSolution() {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var prblmDesc = viewData.problemDescription;
        var prblmDetails = viewData.problemDetails;
        var solutinNumber = viewData.solutionNumber;
        var prblmStatus = viewData.status;
        var prblmPriority = viewData.priority;
        var ApplicableServers = viewData.ApplicableServers;
        var sessnUserId = viewData.sessionUserId;
        var prblmCmts = viewData.problemComments;
        var temp_resp = '';
        var temp_ticketId = '';
        var SltnInsertObject = {};
        var conn = $.hdb.getConnection();
        var que = 'select * from  "'+schemaName+'"."Solution" where "TicketID"=' + prblmDetails;
        var rs = conn.executeQuery(que);
        if (rs.length > 0) {
            $.response.setBody(JSON.stringify("Solution Already Given For TicketId::'" + prblmDetails + "'. You Can Update The Solution In Solution Summary."));
            return;
        }
        //else{}
        ///////////////Maniteja code/////////////
        var ticketobj = ReportProblemInsertObject.$get({
            TicketID: prblmDetails
        });
        if (prblmStatus == "Resolved") {
            ticketobj.Status = prblmStatus;
            ticketobj.ResolvedBy = sessnUserId;
            ticketobj.ResolvedDateTime = new Date();
            ticketobj.$save();
        } else {
            ticketobj.Status = prblmStatus;
            ticketobj.$save();
        }
        var conn = $.hdb.getConnection();
        if (prblmStatus == "Resolved") {
            testSeq = getNextKey('Soltion');
            var query = "insert into \""+schemaName+"\".\"Solution\" values(" + testSeq + "," + parseInt(prblmDetails) + ",'" + prblmDesc + "','','" + prblmStatus + "','" + prblmPriority + "','" + sessnUserId + "',now(),'','','" + solutinNumber + "','" + ApplicableServers + "','" + prblmCmts + "')";
            conn.executeUpdate(query);
            conn.commit();
        } else {
            testSeq = getNextKey('Soltion');
            var query = "insert into \""+schemaName+"\".\"Solution\" (\"SolutionID\",\"TicketID\",\"Discription\",\"LargeComments\",\"Status\",\"Priority\",\"SolutionNumber\",\"ApplicableServers\") values(" + testSeq + "," + parseInt(prblmDetails) + ",'" + prblmDesc + "','" + prblmCmts + "','" + prblmStatus + "','" + prblmPriority + "','" + solutinNumber + "','" + ApplicableServers + "')";
            conn.executeUpdate(query);
            conn.commit();
        }
        var conn = $.hdb.getConnection();
        sessnUserId = "'" + sessnUserId + "'";
        var query = 'select * from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'TempAttachments" where "SessionUserId"=' + sessnUserId;
        var rs = conn.executeQuery(query);
        var bodyAtt = [];
        if (rs != null && rs.length > 0) {
            for (var i = 0; i < rs.length; i++) {
                bodyAtt[i] = rs[i];
            }
            for (var i = 0; i < bodyAtt.length; i++) {
                var sltnAttObject = {};
                //sltnAttObject.SolutionIDKey = SolutionInsertObject.$get({SolutionID:newHistoryEntity.SolutionID});
                sltnAttObject.SolutionIDKey = testSeq
                sltnAttObject.Attachment = bodyAtt[i].Attachment;
                sltnAttObject.FileName = bodyAtt[i].FileName;
                sltnAttObject.FileType = bodyAtt[i].FileType;
                var newAttachEntity = new SolutionAttachInsertObject(sltnAttObject);
                newAttachEntity.$save();
            }
        }
        temp_resp = temp_resp + " before del" + sessnUserId + "  ";
        var deletDuery = 'delete from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'TempAttachments" where "SessionUserId"=' + sessnUserId;
        conn.executeUpdate(deletDuery);
        conn.commit();
        temp_resp = temp_resp + " after del" + " test sp " + deletDuery;
    }
    $.response.setBody(JSON.stringify(responseBody));
}

function updateSolution() {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var prblmDesc = viewData.problemDescription;
        var prblmDetails = viewData.problemDetails;
        var prblmStatus = viewData.status;
        var prblmPriority = viewData.priority;
        var sessnUserId = viewData.sessionUserId;
        var prblmCmts = viewData.problemComments;
        var soltnID = viewData.solID;
        var applicableServers = viewData.applicableServers;
        responseBody = responseBody + 'prblmDesc: ' + prblmDesc + ' prblmDetails' + prblmDetails + ' prblmStatus' + prblmStatus + ' prblmPriority' + prblmPriority + ' sessnUserId' + sessnUserId;
        responseBody = responseBody + ' soltnID' + soltnID;
        responseBody = responseBody + 'Comments: ' + prblmCmts;
        var temp_resp = '';
        var temp_ticketId = '';
        var conn = $.hdb.getConnection();
        var query = "";
        if (btnClickd != null && btnClickd != undefined && btnClickd != '' && btnClickd == 'ApproveSolution') {
            query = "update \""+schemaName+"\".\"Solution\" set \"TicketID\"='" + parseInt(prblmDetails) + "',\"Discription\"='" + prblmDesc + "',\"ResolvedBy\"='" + sessnUserId + "',\"ResolvedDateTime\"=now(),\"Status\"='" + prblmStatus + "',\"ApprovedBy\"='" + sessnUserId + "',\"ApprovedDateTime\"=now(),\"LargeComments\" = '" + prblmCmts + "',\"ApplicableServers\" = '" + applicableServers + "' where \"SolutionID\"='" + parseInt(soltnID) + "'";
        } else {
            query = "update \""+schemaName+"\".\"Solution\" set \"TicketID\"='" + parseInt(prblmDetails) + "',\"Discription\"='" + prblmDesc + "',\"ResolvedBy\"='" + sessnUserId + "',\"ResolvedDateTime\"=now(),\"Status\"='" + prblmStatus + "',\"ApprovedBy\"='',\"ApprovedDateTime\"='',\"LargeComments\" = '" + prblmCmts + "',\"Priority\" = '" + prblmPriority + "',\"ApplicableServers\" = '" + applicableServers + "' where \"SolutionID\"='" + parseInt(soltnID) + "'";
        }
        responseBody = responseBody + ' 332233 query ' + query;
        conn.executeUpdate(query);
        conn.commit();
        var ticketobj = ReportProblemInsertObject.$get({
            TicketID: prblmDetails
        });
        if (prblmStatus == "Resolved") {
            ticketobj.Status = prblmStatus;
            ticketobj.ResolvedBy = sessnUserId;
            ticketobj.ResolvedDateTime = new Date();
            ticketobj.$save();
        } else {
            ticketobj.Status = prblmStatus;
            ticketobj.$save();
        }
        var oJSONEntityData = {};
        oJSONEntityData.SolutionHistoryID = getNextKey('SolutionHistoryID');
        oJSONEntityData.TicketId = prblmDetails;
        oJSONEntityData.SolutionId = soltnID;
        oJSONEntityData.Status = prblmStatus;
        oJSONEntityData.Updatedby = sessnUserId;
        oJSONEntityData.UpdatedTimeDate = new Date();
        var HistoryObject = new SolutionHistoryObject(oJSONEntityData);
        HistoryObject.$save();
    }
    $.response.setBody(responseBody);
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
            //$.response.setBody(JSON.stringify(tesres+" Object Deleted Successfully "));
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

function DeleteSolutionAttachment() {
    var slctedId = $.request.parameters.get('slctdId');
    var tesres = 'In DeleteAttachments ' + slctedId;
    if (DeleteSolutionAttachment !== undefined && DeleteSolutionAttachment !== null) {
        tesres = tesres + " In side if";
        var oEntity = SolutionAttachInsertObject.$get({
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

function deleteAttachmentviews() {
    var sessionUserId = $.request.parameters.get('SessionUserId');
    var conn = $.hdb.getConnection();
    var deletDuery = "delete from  \""+schemaName+"\".\""+schemaName+"::"+cdsName+"TempAttachments\" where \"SessionUserId\"='" + sessionUserId + "'";
    conn.executeUpdate(deletDuery);
    conn.commit();
}

function updateProblem() {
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
   
    responseMsg = responseMsg + "After insert:";
    //}
    $.response.setBody(responseMsg);
}

function getFile() {
    var ticketAttachJson = {};
    try {
        var contents = null;
        var fileName = "";
        var type = "";
        var sessinUsrId = "";
        var schemaName  = "";
        var cdsName     = "";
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
            else if ($.request.parameters[i].name == "schemaName") {
                sessinUsrId = $.request.parameters[i].value;
                break;
            }
            else if ($.request.parameters[i].name == "cdsName") {
                sessinUsrId = $.request.parameters[i].value;
                break;
            }
        }
        ticketAttachJson.FileType = type;
        ticketAttachJson.FileData = contents;
        ticketAttachJson.FileName = fileName;
        ticketAttachJson.sessinUsrId = sessinUsrId;
        ticketAttachJson.cdsName = cdsName;
        ticketAttachJson.schemaName = schemaName;
    } catch (e) {
        throw "Failed to upload file: EXCEPTION=" + e.message;
    }
    return ticketAttachJson;
}
try {
    var body = $.request.body;
    if(body !== undefined) {
    var viewData = JSON.parse(body.asString());
    schemaName 			= viewData.schemaName;
    cdsName 			= viewData.cdsName;
    }
    else {
    	schemaName = $.request.parameters.get("schemaName");
        cdsName = $.request.parameters.get("cdsName");
    }
    var responseMsg = 'responseMsg';
    var btnClickd = $.request.parameters.get('buttonClicked');
    var prvusCmnts = $.request.parameters.get('previousCmnts');
    
    appReqFrom = $.request.parameters.get('reqFrom');
    ReportProblemInsertObject = XSDS.$importEntity(schemaName, cdsName + "TicketDetails", {
        TicketID: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemTicketID\""
        }
    });
    SolutionInsertObject = XSDS.$importEntity(schemaName, cdsName+"Solution", {
        SolutionID: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::Soltion\""
        }
    });
    AttachDeleteObject = XSDS.$importEntity(schemaName, cdsName+"TempAttachments", {}, {
        $schemaName: schemaName
    });
    AttachInsertObject = XSDS.$importEntity(schemaName, cdsName+"Attachments", {
        AttachmentID: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemAttachments\""
        }
    });
    SolutionAttachInsertObject = XSDS.$importEntity(schemaName, cdsName+"SolutionAttachments", {
        AttachmentID: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::SoltionAttachments\""
        }
    });
     SolutionHistoryObject = XSDS.$importEntity(schemaName, cdsName+"SolutionHistory", {
        SolutionHistoryID: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::SolutionHistoryID\""
        }
    });
    
    
    
    
    if (btnClickd !== undefined && btnClickd != null && btnClickd == 'updateProblem') {
        if (prvusCmnts !== undefined && prvusCmnts != null && prvusCmnts != '') {
            var RPCmtsInsertObject = XSDS.$importEntity(schemaName, cdsName+"ProblemComments", {
                CommentID: {
                    $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemComments\""
                }
            });
        } else if (prvusCmnts == undefined || prvusCmnts == null || prvusCmnts == '') {
            var RPCmtsInsertObject = XSDS.$importEntity(schemaName, cdsName+"ProblemComments", {
                CommentID: {
                    $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemComments\""
                }
            });
        }
    } else {
        var RPCmtsInsertObject = XSDS.$importEntity(schemaName, cdsName+"ProblemComments", {
            CommentID: {
                $key: "\""+schemaName+"\".\""+schemaName+".sequence::ReportProblemComments\""
            }
        });
    }
    responseMsg = responseMsg + "responseMsg1: ";
    $.response.setBody(responseMsg);
    if (btnClickd !== undefined && btnClickd != null) {
        switch (btnClickd) {
            case "submitProblem":
                insertProblemReport();
                break;
            case "updateProblem":
                updateProblem();
                break;
            case "DeleteAttachment":
                DeleteAttachment();
                break;
            case "submitSolution":
                insertSolution();
                break;
            case "updateSolution":
                updateSolution();
                break;
            case "ApproveSolution":
                updateSolution();
                break;
            case "DeleteSolutionAttachment":
                DeleteSolutionAttachment();
                break;
            case "Delete":
                deleteAttachmentviews();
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