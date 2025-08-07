var fileDialog = null;
var returnedID = "The Value Is Empty";
var attData = '';
var attchArr = [];
var slctdFileName = null;
var slctdFileType = null;
var slctdId = null;
sap.ui.jsview("problem.problem", {
    getControllerName: function() {
        return "problem.problem";
    },
    createContent: function(oController) {
        var imageMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var userId = null;
        cmtRwlenght = 0;
        cmtnTmp = '';
        ReloadCount = 1;
        var videoHtml = new sap.ui.core.HTML();
        // All variables declaration -- begin
        var problemDescriptionL, problemDetailsL, problemTypeL, priorityL, attachemntsL, problemDescriptionTF, problemCommentsTF, problemTypeDropDown, priorityDropDown, problemDetailsTF, submitProblemButton, problemResponse;
        var oFileUploader = null;
        problemResponse = new sap.ui.commons.TextView();
        problemDetailsTF = new sap.ui.commons.TextField({
            tooltip: 'Please Enter Your Problem Details Here.',
            change: function() {
                if (problemDetailsTF.getValue().trim() != null && problemDetailsTF.getValue().trim() != '' && problemDetailsTF.getValue().trim() != undefined) {
                    problemDetailsTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        //problemTypeTF = new sap.ui.commons.TextField();
        problemDescriptionTF = new sap.ui.commons.TextArea({
            tooltip: 'Please Enter Your Problem Description Here.',
            width: '350px',
            height: '100px',
            change: function() {
                if (problemDescriptionTF.getValue().trim() != null && problemDescriptionTF.getValue().trim() != '' && problemDescriptionTF.getValue().trim() != undefined) {
                    problemDescriptionTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var problemFileType = null;
        var problemFileName = null;
        var fileLayout = new sap.ui.commons.layout.MatrixLayout();
        var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        problemCommentsTF = new sap.ui.commons.TextArea({
            tooltip: 'Please Enter Your Problem Comments Here.',
            width: '350px',
            height: '100px',
            change: function() {
                if (problemCommentsTF.getValue().trim() != null && problemCommentsTF.getValue().trim() != '' && problemCommentsTF.getValue().trim() != undefined) {
                    problemCommentsTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        // Create a ListBox
        var oListBox1 = new sap.ui.commons.ListBox({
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
        var problemTypeListBox1 = new sap.ui.commons.ListBox({
            items: [
                new sap.ui.core.ListItem({
                    text: "Defect"
                }),
                new sap.ui.core.ListItem({
                    text: "Improvement"
                }),
                new sap.ui.core.ListItem({
                    text: "New Feature"
                })
            ]
        });
        var problemTypeDropDown = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select Problem Type.",
            displaySecondaryValues: false,
            "association:listBox": problemTypeListBox1
        });
        var priorityDropDown = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select Priority.",
            displaySecondaryValues: false,
            "association:listBox": oListBox1
        });
        attachTable = new sap.ui.table.DataTable({
            title: "Attachments",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        initializeDialogBox();
        oFileUploader = new sap.ui.commons.FileUploader({
            name: "Attachments",
            maximumFileSize: 300,
            mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
            fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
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
                if (oFileUploader.getValue() != "" || oFileUploader.getValue() != null) {
                    attachmentsAddButton.setEnabled(true);
                }
                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name: "sessionUserId",
                    value: sessionUserId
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
            text: "Submit Problem",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (oController.validatingFields(problemDescriptionTF, problemDetailsTF, oFileUploader.getParameters(), oFileUploader.getUploadUrl(), problemCommentsTF)) {
                    oController.submitProblem(problemDescriptionTF, problemDetailsTF, problemTypeDropDown, priorityDropDown, problemCommentsTF);
                    resetAllFields();
                    if (returnedID != null && returnedID != '') {
                        mbox("SUCCESS", "INSERT_DATA", "InsertedSuccessfully");
                        var ticketid = returnedID.split("ticketid")[1];
                        if (ticketid != undefined) {
                            sendAlert(ticketid);
                        }
                        attachmentsAddButton.setEnabled(false);
                    }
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
        deleteAttach()

        function deleteAttach() {
            oController.deleteAttachmentviews();
        }
        var imageCellBmr = new sap.ui.commons.layout.MatrixLayoutCell();

        function setDialogComponents(slctdFileNameVar, slctdIdVar, slctedFlTypeVar) {
            fileDialog.removeAllContent();
            fileLayout.removeAllRows();
            fileDialog.removeContent(fileLayout);
            fileLayout.createRow("File Name: " + slctdFileNameVar);
            type = slctedFlTypeVar;
            var fileService = "/" + schemaPackName + "/xsds/report_problem/CommonDownloadFileService.xsjs?Entity=" + "TempAttachments" + "&slctdIdVar=" + slctdIdVar + "&ReloadCount=" + ReloadCount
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
        var backButton = new sap.ui.commons.Button({
            text: "Back",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                console.log('inside back');
                problemDescriptionTF = null;
                problemCommentsTF = null;
                problemTypeDropDown = null;
                priorityDropDown = null;
                problemDetailsTF = null;
                attachTable = null;
                var backToView = sap.ui.view({
                    viewName: "problem.ReportProblemMenu",
                    type: sap.ui.core.mvc.ViewType.JS
                });
                homePanel.removeAllContent();
                homePanel.addContent(backToView);
                console.log('inside back end');
            }
        });
        attachmentsAddButton = new sap.ui.commons.Button({
            text: "Attach",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            press: function() {
                if (oFileUploader.getValue() != null && oFileUploader.getValue() != '') {
                    oFileUploader.setUploadUrl("/" + schemaPackName + "/xsds/report_problem/ReportProblemUpload.xsjs");
                    oFileUploader.upload();
                    oFileUploader.setEnabled(false);
                    oFileUploader.attachUploadComplete(function(oEvent) {
                        var sResponse = oEvent.getParameter("response");
                        ServerResponse.setText(sResponse);
                        oFileUploader.setValue("");
                        oController.attachHistory();
                        oFileUploader.setEnabled(true);
                    });
                } else {
                    mbox("ERROR", "FileUpload", "please Attach file");
                }
            }
        });
        problemDescriptionL = new sap.ui.commons.Label({
            text: "Problem Description:",
            labelFor: "problemDescriptionTF",
            required: true
        });
        problemCommentsL = new sap.ui.commons.Label({
            text: "problem Comments:",
            labelFor: "problemCommentsTF",
            required: true
        });
        problemDetailsL = new sap.ui.commons.Label({
            text: "Problem Details:",
            labelFor: "problemDetailsTF",
            required: true
        });
        problemTypeL = new sap.ui.commons.Label({
            text: "Problem Type:",
            labelFor: "problemTypeDropDown",
            required: true
        });
        priorityL = new sap.ui.commons.Label({
            text: "Priority:",
            labelFor: "priorityDropDown",
            required: true
        });
        attachemntsL = new sap.ui.commons.Label({
            text: "Attachments:",
            labelFor: "oFileUploader"
        });
        // creating layout for login ui.
        var problemLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '680px',
            columns: 5,
            widths: ['140px', '350px', '100px', '80px', '10px']
        });
        problemAttachmentCell = new sap.ui.commons.layout.MatrixLayoutCell();
        problemAttachmentCell.setColSpan(6);
        var problemAttachmentLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '610px',
            columns: 5,
            widths: ['140px', '270px', '110px', '800px', '10px']
        });
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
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
                "ColumnName": "AttachmentID",
                "BindingAttribute": "AttachmentID",
                "width": "130px"
            }]
        };
        attachTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = attachTable.getModel();
            deleteButton.setEnabled(true);
            if (attachTable.getSelectedIndex() > -1) {
                slctdFileName = data.getProperty("FileName", selectedRowIndex);
                slctdFileType = data.getProperty("FileType", selectedRowIndex);
                slctdId = data.getProperty("AttachmentID", selectedRowIndex);
                console.log("selectdFileName: " + slctdFileName + " selectdFileType: " + slctdFileType + " slctdId: " + slctdId);
                setDialogComponents(slctdFileName, slctdId, slctdFileType);
            } else {
                deleteButton.setEnabled(false);
            }
        });
        resetAllFields();

        function resetAllFields() {
            problemDescriptionTF.setValue("");
            problemCommentsTF.setValue("");
            problemTypeDropDown.setValue("");
            priorityDropDown.setValue("");
            problemDetailsTF.setValue("");
            attachTable.destroyColumns();
            attachTable.clearSelection();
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
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("Data-", data);
                    var toAddressList = data[0].UserEmailId;
                    toAddressList = toAddressList;
                    console.log("Email List=" + toAddressList);
                    var subject = "NGIMES Support Acknowledgement For Your Ticket.";
                    var body = "Problem:- \n problemDescriptionTF:\n" + problemDescriptionTF.getValue() + "problemDetailsTF: \n." + problemDetailsTF.getValue() + "problemCommentsTF: \n." + problemCommentsTF.getValue();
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

        function sendAlert(ticketid) {
            var flag = "post";
            var emailid = "kishore@atachisystems.com";
            var body = "";
            var subject = "New Ticket";
            var fromAddress = "ngimes@atachisystems.com";
            body = "A New Ticket is raised with the following details." + "%0A" + "%0A";
            body = body + "Ticket ID:" + ticketid + "%0A";
            body = body + "Raised By:" + sessionUserId;
            var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
            aUrl1 = aUrl1 + "flag=" + "post";
            aUrl1 = aUrl1 + "&body=" + body;
            aUrl1 = aUrl1 + "&subject=" + subject;
            aUrl1 = aUrl1 + "&toAddresList=" + emailid;
            aUrl1 = aUrl1 + "&fromAddress=" + fromAddress;
            console.log("passing url: " + aUrl1);
            $.ajax({
                url: aUrl1,
                type: "POST",
                cache: false,
                async: false,
                success: function(myTxt) {
                    console.log(myTxt);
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
        problemLayout.createRow(problemDetailsL, problemDetailsTF);
        problemLayout.createRow(problemTypeL, problemTypeDropDown);
        problemLayout.createRow(priorityL, priorityDropDown);
        problemLayout.createRow(problemDescriptionL, problemDescriptionTF);
        problemLayout.createRow(problemCommentsL, problemCommentsTF);
        problemAttachmentLayout.createRow(attachemntsL, oFileUploader, attachmentsAddButton, deleteButton);
        problemAttachmentCell.addContent(problemAttachmentLayout);
        problemLayout.createRow(problemAttachmentCell);
        problemLayout.createRow("Files Attached: ");
        attachCell = new sap.ui.commons.layout.MatrixLayoutCell();
        attachCell.setColSpan(6);
        attachCell.addContent(attachTable);
        problemLayout.createRow(attachCell);
        problemLayout.createRow(submitProblemButton);
        return problemLayout;
    }
});