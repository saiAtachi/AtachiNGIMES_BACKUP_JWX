var returnedID = "The Value Is Empty";
var attData = '';
var attchArr = [];
var slctdFileName = null;
var slctdFileType = null;
var slctdId = null;
sap.ui.jsview("problem.solution", {
    /**
     * Specifies the Controller belonging to this View. In the case that it is
     * not implemented, or that "null" is returned, this View does not have a
     * Controller.
     *
     * @memberOf reportproblem.login
     */
    getControllerName: function() {
        return "problem.solution";
    },
    /**
     * Is initially called once after the Controller has been instantiated. It
     * is the place where the UI is constructed. Since the Controller is given
     * to this method, its event handlers can be attached right away.
     *
     * @memberOf reportproblem.login
     */
    createContent: function(oController) {
        console.log('Screen: solution.view.js');
        // All variables declaration -- begin
        var solutionSearchL, solutionSearchTF, problemDescriptionL, problemDetailsL, problemTypeL, priorityL, statusL, attachemntsL, problemDescriptionTF, problemCommentsTF, problemTypeDropDown, statusDropDown, priorityDropDown, problemDetailsTF, submitProblemButton, problemResponse;
        var solutionNumberL, solutionNumberTF, applicableServersL;
        var oFileUploader = null;
        var probAttachModel = new sap.ui.model.json.JSONModel();
        var fileLayout = new sap.ui.commons.layout.MatrixLayout();
        var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        //	var videoHtml = null;
        var videoHtml = new sap.ui.core.HTML();
        var oApplicableServersLB = new sap.ui.commons.ListBox({
            items: [
                new sap.ui.core.ListItem({
                    text: "Select"
                }),
                new sap.ui.core.ListItem({
                    text: "ITSUSRAETHAP01-ETH CO CM App PRD"
                }),
                new sap.ui.core.ListItem({
                    text: "ITSUSRAETHAP02-ETH CO CM App PRD"
                }),
                new sap.ui.core.ListItem({
                    text: "ITSUSRAETHCOA1-ETH CO CM App PRD"
                }),
                new sap.ui.core.ListItem({
                    text: "ETHUSCOCOA1-ETH CO CM App PRD"
                }),
                new sap.ui.core.ListItem({
                    text: "ETHUSCOCOA2-ETH CO CM App PRD"
                }),
                new sap.ui.core.ListItem({
                    text: "Hide Section - System InformationSystem Information"
                })
            ]
        });
        var applicableServersTF = new sap.ui.commons.TextArea({
            tooltip: "Please Select Applicable Servers.",
            width: '350px',
            height: '100px',
            editable: true
        });
        applicableServersL = new sap.ui.commons.Label({
            text: "Applicable Servers:",
            labelFor: "priorityDropDown",
            required: true
        });
        problemResponse = new sap.ui.commons.TextView();
        solutionNumberTF = new sap.ui.commons.TextField({
            tooltip: 'Please Enter Your Solution Number Here.',
           
        });
        problemDetailsTF = new sap.ui.commons.TextField({
            tooltip: 'Please Enter Your Problem Details Here.',
            change: function() {
                if (problemDetailsTF.getValue().trim() != null && problemDetailsTF.getValue().trim() != '' && problemDetailsTF.getValue().trim() != undefined) {
                    problemDetailsTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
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
        problemCommentsTF = new sap.ui.commons.TextArea({
            tooltip: 'Please Enter Your Problem Comments Here.',
            width: '550px',
            height: '200px',
            change: function() {
                if (problemCommentsTF.getValue().trim() != null && problemCommentsTF.getValue().trim() != '' && problemCommentsTF.getValue().trim() != undefined) {
                    problemCommentsTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var oListBox1 = new sap.ui.commons.ListBox({
            items: [
                new sap.ui.core.ListItem({
                    text: "Open"
                }),
                new sap.ui.core.ListItem({
                    text: "Resolved"
                }),
                new sap.ui.core.ListItem({
                    text: "In Progress"
                })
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
            title: "Attachments",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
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
                attachmentsAddButton.setEnabled(true);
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
            text: "Submit Solution",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                //if(oController.validatingFields(problemDescriptionTF,problemDetailsTF,oFileUploader.getParameters(),oFileUploader.getUploadUrl(),problemCommentsTF,solutionNumberTF)){
                var response = oController.submitProblem(problemDescriptionTF, problemDetailsTF, problemCommentsTF, statusDropDown, priorityDropDown, solutionNumberTF, applicableServersTF);
                //replyMail(problemDescriptionTF,problemDetailsTF,problemCommentsTF);
                resetAllFields();
                if (response.length > 2) {
                    serverResponseTV.setText(response);
                } else {
                    serverResponseTV.setText("");
                    mbox("SUCCESS", "INSERT_DATA", "Record Inserted Successfully.");
                }
                //}
                //}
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
                console.log("Here...");
                if (oFileUploader.getValue() != null && oFileUploader.getValue() != '') {
                    oFileUploader.setUploadUrl("/" + schemaPackName + "/xsds/report_problem/ReportProblemUpload.xsjs");
                    //uploadUrl : ,
                    oFileUploader.upload();
                    oFileUploader.setEnabled(false);
                    oFileUploader.attachUploadComplete(function(oEvent) {
                        var sResponse = oEvent.getParameter("response");
                        ServerResponse.setText(sResponse);
                        oFileUploader.setValue("");
                        oController.attachHistory();
                        oFileUploader.setEnabled(true);
                    });
                    console.log("Success here");
                } else {
                    mbox("ERROR", "FileUpload", "please Attach file");
                }
            }
        });
        problemDescriptionL = new sap.ui.commons.Label({
            text: "Solution Description:",
            labelFor: "problemDescriptionTF",
            required: true
        });
        problemCommentsL = new sap.ui.commons.Label({
            text: "Solution Comments:",
            labelFor: "problemCommentsTF",
            required: true
        });
        problemDetailsL = new sap.ui.commons.Label({
            text: "Ticket ID:",
            labelFor: "problemDetailsTF",
            required: true
        });
        solutionNumberL = new sap.ui.commons.Label({
            text: "Solution Number:",
            labelFor: "solutionNumberTF",
            required: true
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
            widths: ['140px', '270px', '110px', '800px', '10px']
        });
        var serverResponseTV = sap.ui.getCore().byId("serverResponseTVSolutionView");
        console.log('serverResponseTV', serverResponseTV);
        if (serverResponseTV === undefined) serverResponseTV = new sap.ui.commons.TextView("serverResponseTVSolutionView", {
            design: sap.ui.commons.TextViewDesign.H5
        });
        serverResponseTV.setText("");
        console.log('serverResponseTVAf', sap.ui.getCore().byId("serverResponseTVSolutionView"));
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
            statusDropDown.setValue("");
            priorityDropDown.setValue("");
            problemDetailsTF.setValue("");
            solutionNumberTF.setValue("");
            attachTable.destroyColumns();
            attachTable.clearSelection();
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
                    //attachTable.clearSelection();
                    videoHtml.destroy();
                }
            });
            fileDialog.addButton(buttonClose);
            fileDialog.setDefaultButton(buttonClose);
            console.log("fileDialog initialized.");
        }

        function setDialogComponents(slctdFileNameVar, slctdIdVar, slctedFlTypeVar) {
            fileDialog.removeAllContent();
            fileLayout.removeAllRows();
            fileDialog.removeContent(fileLayout);
            fileLayout.createRow("File Name: " + slctdFileNameVar);
            
            type = slctedFlTypeVar;
            var fileService = "/" + schemaPackName + "/xsds/report_problem/CommonDownloadFileService.xsjs?Entity=" + "TempAttachments" + "&slctdIdVar=" + slctdIdVar + "&ReloadCount=" + ReloadCount + "&schemaName=" + schemaPackName + "&cdsName=" + cdsName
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

        function replyMail(problemDescriptionTF, problemDetailsTF, problemCommentsTF, solutionNumberTF) {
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
                    var body = "Problem:- \n problemDescriptionTF:\n" + problemDescriptionTF.getValue() + "problemDetailsTF: \n." + problemDetailsTF.getValue() + "problemCommentsTF: \n." + problemCommentsTF.getValue() + "solutionNumberTF: \n." + solutionNumberTF.getValue();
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
                                //serverResponseTV.setText("Mail Sent Successfully.");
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
                ColumnName: "SolutionIDKey.SolutionID",
                Value: ticketNum
            }];
            viewData.Projection = {
                FileName: true,
                FileType: true,
                AttachmentID: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            viewData.OrderBy = [{
                ColumnName: "FileName",
                Desc: true
            }];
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
        problemLayout.createRow(problemDetailsL, problemDetailsTF);
        problemLayout.createRow(solutionNumberL, solutionNumberTF);
        problemLayout.createRow(statusL, statusDropDown);
        problemLayout.createRow(priorityL, priorityDropDown);
        problemLayout.createRow(applicableServersL, applicableServersTF);
        problemLayout.createRow(problemDescriptionL, problemDescriptionTF);
        problemLayout.createRow(problemCommentsL, problemCommentsTF);
        problemAttachmentLayout.createRow(attachemntsL, oFileUploader, attachmentsAddButton, deleteButton);
        problemAttachmentCell.addContent(problemAttachmentLayout);
        problemLayout.createRow(problemAttachmentCell);
        problemLayout.createRow("Files Attached: ");
        //problemLayout.createRow(serverResponseMLC1);
        problemLayout.createRow(serverResponseTV);
        attachCell = new sap.ui.commons.layout.MatrixLayoutCell();
        attachCell.setColSpan(6);
        attachCell.addContent(attachTable);
        problemLayout.createRow(attachCell);
        problemLayout.createRow(submitProblemButton);
        return problemLayout;
    }
});