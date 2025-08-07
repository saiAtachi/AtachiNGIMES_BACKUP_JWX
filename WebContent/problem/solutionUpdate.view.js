var returnedID = "The Value Is Empty";
var attData = '';
var attchArr = [];
var slctdFileName = null;
var slctdFileType = null;
var slctdId = null;
var solID = '';
var ticketNumber = "";
sap.ui.jsview("problem.solutionUpdate", {
    /**
     * Specifies the Controller belonging to this View. In the case that it is
     * not implemented, or that "null" is returned, this View does not have a
     * Controller.
     *
     * @memberOf reportproblem.login
     */
    getControllerName: function() {
        return "problem.solutionUpdate";
    },
    /**
     * Is initially called once after the Controller has been instantiated. It
     * is the place where the UI is constructed. Since the Controller is given
     * to this method, its event handlers can be attached right away.
     *
     * @memberOf reportproblem.login
     */
    createContent: function(oController) {
        console.log('Screen: solutionUpdate.view.js');
        var solutionSearchL, solutionSearchTF, problemDescriptionL, problemDetailsL, problemTypeL, statusL, priorityL, attachemntsL, problemDescriptionTF, problemCommentsTF, problemTypeDropDown, statusDropDown, priorityDropDown, problemDetailsTF, submitProblemButton, approveProblemButton, problemResponse;
        var solutionNumberL, solutionNumberTF, applicableServersL;
        var oFileUploader = null;
        problemDetailsTF = '';
        var probAttachModel = new sap.ui.model.json.JSONModel();
        var probAttachmentsModel = new sap.ui.model.json.JSONModel();
        var fileLayout = new sap.ui.commons.layout.MatrixLayout();
        var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var videoHtml = new sap.ui.core.HTML();
        var sResponse = '';
        var buttonclicd = '';
        var tempCmtn = '';
        problemResponse = new sap.ui.commons.TextView();
        problemDescriptionTF = new sap.ui.commons.TextArea({
            tooltip: 'Please Enter Your Problem Description Here.',
            width: '550px',
            height: '100px',
            change: function() {
                if (problemDescriptionTF.getValue().trim() != null && problemDescriptionTF.getValue().trim() != '' && problemDescriptionTF.getValue().trim() != undefined) {
                    problemDescriptionTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        solutionID = new sap.ui.commons.TextView({
            text: "Solution ID:",
            design: sap.ui.commons.TextViewDesign.H1
        });
        solutionNumberL = new sap.ui.commons.TextView({
            text: "Solution Number:",
            design: sap.ui.commons.TextViewDesign.H1
        });
        problemCommentsTF = new sap.ui.commons.TextArea({
            tooltip: 'Please Enter Your Solution Comments Here.',
            width: '550px',
            height: '200px',
            change: function() {
                if (problemCommentsTF.getValue().trim() != null && problemCommentsTF.getValue().trim() != '' && problemCommentsTF.getValue().trim() != undefined) {
                    problemCommentsTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        prvSolutionCommentsTF = new sap.ui.commons.TextArea({
            tooltip: 'Please Enter Your Solution Comments Here.',
            width: '550px'
        });
        prvSolutionCommentsTF.attachChange(function() {
            prvSolutionCommentsTF.setEditable(true);
        });
        var oListBox1 = new sap.ui.commons.ListBox({
            items: [
            ]
        });
        var oListBox2 = new sap.ui.commons.ListBox({
            items: [
                new sap.ui.core.ListItem({
                    text: "Low"
                }),
                new sap.ui.core.ListItem({
                    text: "Medium"
                }),
                new sap.ui.core.ListItem({
                    text: "High"
                })
            ]
        });
        var applicableServersTF = new sap.ui.commons.TextArea({
            tooltip: "Please Select Applicable Servers.",
            width: '350px',
            height: '100px',
            editable: true
        });
        initializeDialogBox();
        statusDropDown = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select Status.",
            displaySecondaryValues: false,
            "association:listBox": oListBox1
        });
        priorityDropDown = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select Priority.",
            displaySecondaryValues: false,
            "association:listBox": oListBox2
        });
        attachTable = new sap.ui.table.DataTable({
            title: "Solution Attachments",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        ProblemattachTable = new sap.ui.table.DataTable({
            title: "Problem Attachments",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        solutionHistoryTable = new sap.ui.table.DataTable({
            title: "Solution History",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        oFileUploader = new sap.ui.commons.FileUploader({
            name: "Attachments",
            maximumFileSize: 300,
            mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword,zip",
            fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4,zip",
            uploadOnChange: false,
            multiple: false,
            fileSizeExceed: function(oEvent) {
                var sName = oEvent.getParameter("fileName");
                var fSize = oEvent.getParameter("fileSize");
                var fLimit = oFileUploader.getMaximumFileSize();
                sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
            },
            change: function(oEvent) {
                isFileSelected = true;
                attachmentsAddButton.setEnabled(true);
                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name: "sessionUserId",
                    value: sessionUserId
                }));
                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name: "reqType",
                    value: "update"
                }));
                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name: "ticketNum",
                    value: solID
                }));
                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name: "schemaName",
                    value: schemaPackName
                }));
                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name: "cdsName",
                    value: cdsName
                }));
            },
            typeMissmatch: function(oEvent) {
                var sName = oEvent.getParameter("fileName");
                var sType = oEvent.getParameter("fileType");
                var sMimeType = oFileUploader.getMimeType();
                if (!sMimeType) {
                    sMimeType = oFileUploader.getFileType();
                }
                sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
            },
        });
        submitProblemButton = new sap.ui.commons.Button({
            text: "Update Solution",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (oController.validatingFields(problemDescriptionTF, problemDetailsTF, oFileUploader.getParameters(), oFileUploader.getUploadUrl(), problemCommentsTF)) {
                    buttonclicd = 'updateSolution';
                    var tempCmmnts = prvSolutionCommentsTF.getValue().trim() + ' \n' + problemCommentsTF.getValue().trim();
                    oController.submitProblem(solID, problemDescriptionTF, problemDetailsTF, tempCmmnts, statusDropDown, buttonclicd, priorityDropDown, applicableServersTF);
                    resetAllFields();
                    reloadreportTable();
                    if (returnedID != null && returnedID != '') {
                        mbox("SUCCESS", "DataUpdate", "Update Successfully");
                        loadSolutionHistory(ticketNumber)
                        return false;
                    } else {
                        return true;
                    }
                }
            }
        });
        approveProblemButton = new sap.ui.commons.Button({
            text: "Approve",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (oController.validatingFields(problemDescriptionTF, problemDetailsTF, oFileUploader.getParameters(), oFileUploader.getUploadUrl(), problemCommentsTF)) {
                    buttonclicd = 'ApproveSolution';
                    var tempCmmnts = prvSolutionCommentsTF.getValue().trim() + '\n' + problemCommentsTF.getValue().trim();
                    oController.submitProblem(solID, problemDescriptionTF, problemDetailsTF, tempCmmnts, statusDropDown, buttonclicd, priorityDropDown, applicableServersTF);
                    resetAllFields();
                    if (returnedID != null && returnedID != '') {
                        mbox("SUCCESS", "ApproveSolution", "Approved Successfully");
                        return false;
                    } else {}
                    return true;
                }
            }
        });
        deleteButton = new sap.ui.commons.Button({
            text: "Delete",
            enabled: false,
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                oController.deleteAttachment();
                oController.attachHistory();
                oFileUploader.setValue("");
                deleteButton.setEnabled(false);
            }
        });
        var downloadButton = new sap.ui.commons.Button({
            text: "Download",
            enabled: true,
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var packName = window.location.pathname.split("/");
                var temp = packName[1].split("/");
                var pack = temp[0];
                var serviceURL = "https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/ias/";
                serviceURL = serviceURL + pack;
                serviceURL = serviceURL + "/SolutionAttachments/AttachmentID/" + slctdId + "/admin/null/null/Attachment/ViewDoc";
                console.log('packName: ', packName);
                console.log('temp: ', temp);
                console.log('slctdId: ', slctdId);
                console.log('serviceURL: ', serviceURL);
                window.open(serviceURL);
                
            }
        });
        attachmentsAddButton = new sap.ui.commons.Button({
            text: "Attach",
            style: sap.ui.commons.ButtonStyle.Accept,
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            press: function() {
                oFileUploader.setUploadUrl("/" + schemaPackName + "/xsds/report_problem/solutionUpdateUpload.xsjs");
                oFileUploader.upload();
                oFileUploader.setEnabled(false);
                oFileUploader.attachUploadComplete(function(oEvent) {
                    console.log(' File upload after complete: ');
                    sResponse = oEvent.getParameter("response");
                    ServerResponse.setText(sResponse);
                    oFileUploader.setValue("");
                    loadAttachmentsTable(solDetModelArray[0].SolID);
                    oFileUploader.setEnabled(true);
                });
                console.log('after attachments11 22 ' + sResponse);
            }
        });
        problemDescriptionL = new sap.ui.commons.Label({
            text: "Solution Description:",
            labelFor: "problemDescriptionTF",
            required: true
        });
        problemCommentsL = new sap.ui.commons.Label({
            text: "Add Comments:",
            labelFor: "problemCommentsTF",
            required: true
        });
        prvCommentsL = new sap.ui.commons.Label({
            text: "Solution Comments:",
            labelFor: "prvSolutionCommentsTF",
            required: true
        });
        problemDetailsL = new sap.ui.commons.TextView({
            text: "Ticket ID:",
            design: sap.ui.commons.TextViewDesign.H1
        });
        statusL = new sap.ui.commons.Label({
            text: "Status:",
            labelFor: "statusDropDown",
            required: true
        });
        priorityL = new sap.ui.commons.Label({
            text: "Priority:",
            labelFor: "priorityDropDown",
            required: true
        });
        applicableServersL = new sap.ui.commons.Label({
            text: "Applicable Servers:",
            labelFor: "priorityDropDown",
            required: true
        });
        attachemntsL = new sap.ui.commons.Label({
            text: "Attachments:",
            labelFor: "oFileUploader"
        });
        var problemLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '610px',
            columns: 5,
            widths: ['140px', '550px', '110px', '80px', '10px']
        });
        problemAttachmentCell = new sap.ui.commons.layout.MatrixLayoutCell();
        problemAttachmentCell.setColSpan(6);
        var problemAttachmentLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '610px',
            columns: 5,
            widths: ['140px', '270px', '110px', '100px', '510px']
        });
        attachemntsCols = {
            "cols1": [{
                "ColumnName": "File Name",
                "BindingAttribute": "FileName",
                "width": "130px"
            }, {
                "ColumnName": "File Type",
                "BindingAttribute": "FileType",
                "width": "130px"
            }, {
                "ColumnName": "ID",
                "BindingAttribute": "AttachmentID",
                "width": "130px"
            }]
        };
        solutionHistoryCols = {
            "cols": [{
                "ColumnName": "TicketId",
                "BindingAttribute": "TicketId",
                "width": "130px"
            }, {
                "ColumnName": "SolutionId",
                "BindingAttribute": "SolutionId",
                "width": "130px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "130px"
            }, {
                "ColumnName": "Updatedby",
                "BindingAttribute": "Updatedby",
                "width": "130px"
            }, {
                "ColumnName": "UpdatedTimeDate",
                "BindingAttribute": "UpdatedTimeDate",
                "width": "130px"
            }]
        };
        var solutionHistoryModel = new sap.ui.model.json.JSONModel();
        attachTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = attachTable.getModel();
            deleteButton.setEnabled(true);
            if (attachTable.getSelectedIndex() > -1) {
                slctdFileName = data.getProperty("FileName", selectedRowIndex);
                slctdFileType = data.getProperty("FileType", selectedRowIndex);
                slctdId = data.getProperty("AttachmentID", selectedRowIndex);
                console.log("selectdFileName: " + slctdFileName + " selectdFileType: " + slctdFileType + " slctdId: " + slctdId);
                entityName = "SolutionAttachments";
                setDialogComponents(slctdFileName, slctdId, slctdFileType, entityName);
            } else {
                deleteButton.setEnabled(false);
            }
        });
        ProblemattachTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = ProblemattachTable.getModel();
            deleteButton.setEnabled(true);
            if (ProblemattachTable.getSelectedIndex() > -1) {
                slctdFileName = data.getProperty("FileName", selectedRowIndex);
                slctdFileType = data.getProperty("FileType", selectedRowIndex);
                slctdId = data.getProperty("AttachmentID", selectedRowIndex);
                console.log("selectdFileName: " + slctdFileName + " selectdFileType: " + slctdFileType + " slctdId: " + slctdId);
                entityName = "Attachments";
                setDialogComponents(slctdFileName, slctdId, slctdFileType, entityName);
            }
        });
        resetAllFields();
        function resetAllFields() {
            prblmDetails = '';
            problemDescriptionTF.setValue("");
            problemCommentsTF.setValue("");
            statusDropDown.setValue("");
            priorityDropDown.setValue("");
            attachTable.destroyColumns();
            attachTable.clearSelection();
            ProblemattachTable.destroyColumns();
            ProblemattachTable.clearSelection();
            solutionHistoryTable.destroyColumns();
            solutionHistoryTable.clearSelection();
        }

        function reloadreportTable() {
            var viewData = {};
            console.log('solDetModelArray[0].SolID: ', solDetModelArray[0].SolID);
            viewData.udpateConditin = solDetModelArray[0].SolID;
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/report_problem/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log('reloadreportTable: ', data);
                    problemCommentsTF.setValue("");
                    prvSolutionCommentsTF.setValue(data[0].LARGECOMMENTS).addStyleClass("myBlueText");
                    problemDescriptionTF.setValue(data[0].Discription);
                    console.log('data[0].ApplicableServers11221: ');
                    console.log('data[0].ApplicableServers: ', data[0].ApplicableServers);
                    applicableServersTF.setValue(data[0].ApplicableServers);
                }
            });
        }

        function initializeDialogBox() {
            fileDialog = new sap.ui.commons.Dialog({
                closed: function() {
                    videoHtml.destroy();
                }
            });
            fileDialog.setKeepInWindow(true);
            fileDialog.setAutoClose(false);
            fileDialog.setTitle("Testing Titile");
            fileDialog.setWidth("950px");
            fileDialog.setHeight("560px");
            var buttonClose = new sap.ui.commons.Button({
                text: "Close",
                press: function(oControlEvent) {
                    oControlEvent.getSource().getParent().close();
                    videoHtml.destroy();
                }
            });
            fileDialog.addButton(buttonClose);
            fileDialog.setDefaultButton(buttonClose);
            console.log("fileDialog initialized.");
        }

        function setDialogComponents(slctdFileNameVar, slctdIdVar, slctedFlTypeVar, entityName) {
            fileDialog.removeAllContent();
            fileLayout.removeAllRows();
            fileDialog.removeContent(fileLayout);
            fileLayout.createRow("File Name: " + slctdFileNameVar);
            type = slctedFlTypeVar;
            console.log("type", type);
            console.log('fileTypeTF.getValue()-' + type);
            var fileService = "/"+schemaPackName+"/xsds/report_problem/CommonDownloadFileService.xsjs?Entity="
                //+ "SolutionAttachments"
                + entityName + "&slctdIdVar=" + slctdIdVar + "&ReloadCount=" + ReloadCount + "&schemaName=" + schemaPackName + "&cdsName=" + cdsName
            if (type == 'image/jpeg' || type == 'image/png') {
                var oImg = new sap.ui.commons.Image({
                    src: fileService,
                    alt: slctdFileNameVar + "_" + "Sanoya_Pharma1.jpg",
                    tooltip: 'Picture of Contact',
                    height: '350px',
                    width: '500px'
                });
                imageCell.removeAllContent();
                imageCell.setColSpan(2);
                imageCell.addContent(oImg);
                fileLayout.createRow(imageCell);
                fileDialog.addContent(fileLayout);
                oImg.rerender();
                console.log('image created and placed' + fileService);
                fileDialog.open();
            } else if (type == "video/mp4") {
                fileLayout.removeAllRows();
                videoHtml = new sap.ui.core.HTML();
                videoHtml.setContent('<video width="880px" height="440px" controls><source src="' + fileService + '" type="video/mp4"></video>');
                var html = new sap.ui.core.HTML();
                html.setContent('<a href="' + fileService + '" download="' + slctdFileNameVar + '">Download</a>');
                fileLayout.createRow("File Name: " + slctdFileNameVar, html);
                imageCell.removeAllContent();
                imageCell.setColSpan(2);
                imageCell.addContent(videoHtml);
                fileLayout.createRow(imageCell);
                fileDialog.addContent(fileLayout);
                fileDialog.open();
            } else if (type != null && type != "") {
                var html = new sap.ui.core.HTML();
                console.log("fileService" + fileService);
                html.setContent("<a href=" + fileService + " download='" + slctdFileNameVar + "'>Download Files</a>");
                fileDialog.setWidth("300px");
                fileDialog.setHeight("200px");
                fileLayout.createRow(html);
                fileDialog.addContent(fileLayout);
                fileDialog.open();
            } else {
                mbox("File Not Found", slctdFileNameVar, "File was not found,Please try to upload again.");
            }
            console.log("fileDialog setDialogComponents1.");
        }

        function replyMail(problemDescriptionTF, problemDetailsTF, problemCommentsTF) {
            var viewData = {};
            viewData.EntityName = "SupportUserDetails";
            viewData.Condition = [{
                ColumnName: "UserName",
                Value: sessionUserId
            }];
            viewData.Projection = {
                UserEmailId: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    //sap.ui.core.BusyIndicator.show(0);},complete : function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("Data-", data);
                    var toAddressList = data[0].UserEmailId;
                    toAddressList = toAddressList;
                    console.log("Email List=" + toAddressList);
                    var subject = "NGIMES Support Acknowledgement For Your Ticket.";
                    var body = "Problem:- \n problemDescriptionTF:\n" + problemDescriptionTF.getValue() + "problemDetailsTF: \n." + problemDetailsTF + "problemCommentsTF: \n." + problemCommentsTF.getValue() + "solutionNumberTF: \n." + solutionNumberTF.getValue();
                    var toAddress = [];
                    if (toAddressList != null && toAddressList.length > 0) {
                        var aUrl1 = 'https://smtpb58cb6644.us1.hana.ondemand.com/SendEmailModule/Mail?';
                        aUrl1 = addURLParams(aUrl1, 'fromaddress', "kishore@atachisystems.com");
                        aUrl1 = addURLParams(aUrl1, 'mailtext', body);
                        aUrl1 = addURLParams(aUrl1, 'subjecttext', subject);
                        aUrl1 = addURLParams(aUrl1, 'toaddress', toAddressList);
                        $.ajax({
                            url: aUrl1,
                            method: 'POST',
                            success: function(myTxt) {
                                console.log(myTxt);
                                var statusObj = {};
                                statusObj.sentStatus = "Sent";
                                statusObj.sentList = toAddressList;
                                statusObj.notSentList = "";
                                alert("Mail Sent Successfully.");
                                return statusObj;
                            },
                            error: function(jqXHR, textStatus, errorThrown) {
                                if (jqXHR.responseText == undefined) {
                                    console.log('undefined value from server');
                                } else {
                                    console.log(jqXHR.responseText);
                                }
                            }
                        });
                    }
                }
            });
        }

        function loadAttachmentsTable(ticketNum) {
            console.log('after the code 111', ticketNum);
            var viewData = {};
            viewData.EntityName = "SolutionAttachments";
            viewData.Condition = [{
                ColumnName: "SolutionIDKey",
                Value: ticketNum
            }];
            viewData.Projection = {
                FileName: true,
                FileType: true,
                AttachmentID: true
            };
            viewData.OrderBy = [{
                ColumnName: "FileName",
                Desc: true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    probAttachModel.setData({
                        reportRows: data,
                        attachemntsCols: attachemntsCols
                    });
                    attachTable.setModel(probAttachModel);
                    attachTable.bindAggregation("columns", "/attachemntsCols/cols1", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    attachTable.bindRows("/reportRows");
                }
            });
        }

        function loadProblemAttachmentsTable(ticketNum) {
            console.log('loadProblemAttachmentsTable', ticketNum);
            var viewData = {};
            viewData.EntityName = "Attachments";
            viewData.Condition = [{
                ColumnName: "TicketIDKey.TicketID",
                Value: ticketNum
            }];
            viewData.Projection = {
                FileName: true,
                FileType: true,
                AttachmentID: true
            };
            viewData.OrderBy = [{
                ColumnName: "FileName",
                Desc: true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("data issssssss", data);
                    probAttachmentsModel.setData({
                        reportRows: data,
                        attachemntsCols: attachemntsCols
                    });
                    ProblemattachTable.setModel(probAttachmentsModel);
                    ProblemattachTable.bindAggregation("columns", "/attachemntsCols/cols1", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    ProblemattachTable.bindRows("/reportRows");
                }
            });
        }

        function loadSolutionHistory(ticketNum) {
            console.log('after the code ticketNum', ticketNum);
            var viewData = {};
            viewData.EntityName = "SolutionHistory";
            viewData.Condition = [{
                ColumnName: "TicketId",
                Value: ticketNum
            }];
            viewData.Projection = {
                TicketId: true,
                SolutionId: true,
                Status: true,
                Updatedby: true,
                UpdatedTimeDate: true
            };
            viewData.TimeZone = [{
                ColumnName: "UpdatedTimeDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("response", data);
                    solutionHistoryModel.setData({
                        reportRows: data,
                        solutionHistoryCols: solutionHistoryCols
                    });
                    solutionHistoryTable.setModel(solutionHistoryModel);
                    solutionHistoryTable.bindAggregation("columns", "/solutionHistoryCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    solutionHistoryTable.bindRows("/reportRows");
                }
            });
        }
        if (solDetModelArray != null && solDetModelArray.length > 0) {
            console.log('solDetModelArray', solDetModelArray);
            solID = '';
            console.log('solDetModelArray[0].TicketID', solDetModelArray[0].TickID);
            problemDetailsTF = solDetModelArray[0].TickID;
            solutionNumberTF = solDetModelArray[0].SolutionNumber;
            console.log('solDetModelArray[0].Discription', solDetModelArray[0].Discpn);
            problemDescriptionTF.setValue(solDetModelArray[0].Discpn);
            console.log('solDetModelArray[0].Comments', solDetModelArray[0].Cmmts);
            prvSolutionCommentsTF.setValue(solDetModelArray[0].Cmmts).addStyleClass("myBlueText");
            console.log('Comments Length 1111: ', prvSolutionCommentsTF.getValue().length);
            console.log('Comments  .getMetadata(): ', prvSolutionCommentsTF);
            if (parseInt(prvSolutionCommentsTF.getValue().length) > 95) {
                var tempHeight = parseInt(prvSolutionCommentsTF.getValue().length / 70);
                console.log("tempHeight: ", tempHeight);
                prvSolutionCommentsTF.setRows(tempHeight);
                console.log('SolID', solDetModelArray[0].SolID);
               
            } else {
                prvSolutionCommentsTF.setRows(3);
            }
            
            statusDropDown.setValue(solDetModelArray[0].Stas);
            priorityDropDown.setValue(solDetModelArray[0].Priority);
            applicableServersTF.setValue(solDetModelArray[0].ApplicableServers);
            solID = solDetModelArray[0].SolID;
            loadAttachmentsTable(solDetModelArray[0].SolID);
            loadProblemAttachmentsTable(solDetModelArray[0].TickID);
            loadSolutionHistory(solDetModelArray[0].TickID);
            ticketNumber = solDetModelArray[0].TickID;
            if (solDetModelArray[0].Stas == "Resolved") {
                statusDropDown.addItem(new sap.ui.core.ListItem({
                    text: "ReOpen"
                }));
                statusDropDown.addItem(new sap.ui.core.ListItem({
                    text: "Resolved"
                }));
            }
            if (solDetModelArray[0].Stas == "Open") {
                statusDropDown.addItem(new sap.ui.core.ListItem({
                    text: "Open"
                }));
                statusDropDown.addItem(new sap.ui.core.ListItem({
                    text: "In Progress"
                }));
                statusDropDown.addItem(new sap.ui.core.ListItem({
                    text: "Resolved"
                }));
            }
            if (solDetModelArray[0].Stas == "In Progress") {
                statusDropDown.addItem(new sap.ui.core.ListItem({
                    text: "In Progress"
                }));
                statusDropDown.addItem(new sap.ui.core.ListItem({
                    text: "Resolved"
                }));
            }
            if (solDetModelArray[0].Stas == "ReOpen") {
                statusDropDown.addItem(new sap.ui.core.ListItem({
                    text: "ReOpen"
                }));
                statusDropDown.addItem(new sap.ui.core.ListItem({
                    text: "Resolved"
                }));
            }
        }
        problemLayout.createRow(solutionID, solID);
        problemLayout.createRow(solutionNumberL, solutionNumberTF);
        problemLayout.createRow(problemDetailsL, problemDetailsTF);
        problemLayout.createRow(statusL, statusDropDown);
        problemLayout.createRow(priorityL, priorityDropDown);
        problemLayout.createRow(applicableServersL, applicableServersTF);
        problemLayout.createRow(problemDescriptionL, problemDescriptionTF);
        problemLayout.createRow(prvCommentsL, prvSolutionCommentsTF);
        problemAttachmentLayout.createRow(attachemntsL, oFileUploader, attachmentsAddButton, deleteButton);
        var ServerResponseLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '820px',
            columns: 1,
            widths: ['820px']
        });
        ServerResponseLayout.createRow(ServerResponse);
        var ServerResponseCell = new sap.ui.commons.layout.MatrixLayoutCell();
        ServerResponseCell.setColSpan(6);
        ServerResponseCell.addContent(ServerResponseLayout);
        problemLayout.createRow(ServerResponseCell);
        problemAttachmentCell.addContent(problemAttachmentLayout);
        problemLayout.createRow(problemAttachmentCell);
        problemLayout.createRow("Files Attached: ");
        ProblemattachCell = new sap.ui.commons.layout.MatrixLayoutCell();
        ProblemattachCell.setColSpan(6);
        ProblemattachCell.addContent(ProblemattachTable);
        problemLayout.createRow(ProblemattachCell);
        solutionHistoryCell = new sap.ui.commons.layout.MatrixLayoutCell();
        solutionHistoryCell.setColSpan(6);
        solutionHistoryCell.addContent(solutionHistoryTable);
        problemLayout.createRow(solutionHistoryCell);
        attachCell = new sap.ui.commons.layout.MatrixLayoutCell();
        attachCell.setColSpan(6);
        attachCell.addContent(attachTable);
        problemLayout.createRow(attachCell);
        problemLayout.createRow(submitProblemButton, approveProblemButton);
        return problemLayout;
    }
});