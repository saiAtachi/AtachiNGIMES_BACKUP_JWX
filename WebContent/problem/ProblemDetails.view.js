var fileDialog = null;
sap.ui.jsview("problem.ProblemDetails", {
    getControllerName: function() {
        return "problem.ProblemDetails";
    },
    createContent: function(oController) {
        var imageMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        console.log('Screen: ProblemDetails.view.js');
        var userId = null;
        cmtRwlenght = 0;
        cmtnTmp = '';
        ReloadCount = 1;
        var videoHtml = new sap.ui.core.HTML();
        var problemDescriptionL, problemDescriptionTF, ticketNumber, ticketNum, problemCommentsL, problemCommentsTF;
        var priorityVal, problemType;
        var oFileUploader = null;
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1320px',
            columns: 5,
            widths: ['120px', '1000px', '100px', '100px', '0px']
        });
        var detailsLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '700px',
            columns: 5,
            widths: ['150px', '200px', '100px', '150px', '100px']
        });
        var commentsLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1175px',
            columns: 2,
            widths: ['150px', '1025px']
        });
        var reportTable = new sap.ui.table.DataTable({
            width: '1175px',
            visibleRowCount: 4,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var discColumn = new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Problem Description"
            }),
            template: new sap.ui.commons.TextView().bindProperty("text", "ProblemDescription"),
            sortProperty: "ProblemDescription",
            filterProperty: "ProblemDescription",
            width: "200px"
        });
        reportTable.addColumn(discColumn);
        var detColumn = new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Problem Details"
            }),
            template: new sap.ui.commons.TextView().bindProperty("text", "ProblemDetails"),
            sortProperty: "ProblemDetails",
            filterProperty: "ProblemDetails",
            width: "200px"
        });
        reportTable.addColumn(detColumn);
        var raisedByColumn = new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Problem RaisedBy"
            }),
            template: new sap.ui.commons.TextView().bindProperty("text", "ProblemRaisedBy"),
            sortProperty: "ProblemRaisedBy",
            filterProperty: "ProblemRaisedBy",
            width: "200px"
        });
        reportTable.addColumn(raisedByColumn);
        var problemFileType = null;
        var problemFileName = null;
        var fileLayout = new sap.ui.commons.layout.MatrixLayout();
        var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var priority = new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Priority"
            }),
            template: new sap.ui.commons.TextView().bindProperty("text", "Priority"),
            sortProperty: "Priority",
            filterProperty: "Priority",
            width: "200px"
        });
        var reportCols = {
            "cols": [{
                "ColumnName": "FileName",
                "BindingAttribute": "FileName",
                "width": "5px"
            }, {
                "ColumnName": "FileType",
                "BindingAttribute": "FileType",
                "width": "5px"
            }]
        };
        /////////////////////////////////////////////////////////////////////////////
        var solreportCols = {
            "cols": [{
                "ColumnName": "FileName",
                "BindingAttribute": "FileName",
                "width": "5px"
            }, {
                "ColumnName": "FileType",
                "BindingAttribute": "FileType",
                "width": "5px"
            }]
        };
        ////////////////////////////////////////////////////////////////////////////
        problemDescriptionL = new sap.ui.commons.TextView({
            text: "Problem Description:",
            design: sap.ui.commons.TextViewDesign.H1
                //labelFor : "problemDescriptionTF"
                //required : true
        });
        ticketNumber = new sap.ui.commons.TextView({
            text: "NGIMES Ticket ID:",
            design: sap.ui.commons.TextViewDesign.H1
        });
        problemDescriptionTF = new sap.ui.commons.TextArea({
            //id : 'problemDescriptionTF',
            tooltip: 'Your Ticket Problem Description.',
            width: '900px',
            editable: false,
            height: '30px',
        });
        problemCommentsTF = new sap.ui.commons.TextArea({
            tooltip: 'Recent Your Comments.',
            width: '900px',
            editable: false
        });
        priorityL = new sap.ui.commons.TextView({
            text: "Priority:",
            design: sap.ui.commons.TextViewDesign.H1
        });
        problemTypeL = new sap.ui.commons.TextView({
            text: "Problem Type:",
            design: sap.ui.commons.TextViewDesign.H1
        });
        var problemTypeDropDown = new sap.ui.commons.ListBox({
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
        problemType = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select Problem Type.",
            displaySecondaryValues: false,
            "association:listBox": problemTypeDropDown
        });
        var StatusDropDown = new sap.ui.commons.ListBox({
            items: [
                new sap.ui.core.ListItem({
                    text: "Open"
                }),
                new sap.ui.core.ListItem({
                    text: "InProgress"
                }),
                new sap.ui.core.ListItem({
                    text: "Resolved"
                }),
                new sap.ui.core.ListItem({
                    text: "Closed"
                }),
                new sap.ui.core.ListItem({
                    text: "Null"
                })
            ]
        });
        StatusL = new sap.ui.commons.TextView({
            text: "Status:",
            design: sap.ui.commons.TextViewDesign.H1
        });
        StatusDD = new sap.ui.commons.TextField({
            tooltip: "Please Select Stutus.",
            displaySecondaryValues: false,
            editable: false,
            "association:listBox": StatusDropDown
        });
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
        priorityVal = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select Priority.",
            displaySecondaryValues: false,
            "association:listBox": oListBox1
        });
        problemCommentsL = new sap.ui.commons.TextView({
            text: "Comments: ",
            design: sap.ui.commons.TextViewDesign.H1
                //labelFor : "problemCommentsTF"
        });
        addCommentsL = new sap.ui.commons.TextView({
            text: "Add Comments: ",
            design: sap.ui.commons.TextViewDesign.H1
                //labelFor : "addCommentsTF"
        });
        addCommentsTF = new sap.ui.commons.TextArea({
            tooltip: 'Your Comments.',
            width: '900px',
            height: '150px',
        });
        reportTable.addColumn(priority);
        problemDescriptionTF.setValue(probDetModelArray[0].ProblemDescription);
        ticketNum = probDetModelArray[0].TicketID;
        //alert(ticketNum);
        priorityVal.setValue(probDetModelArray[0].Priority);
        problemType.setValue(probDetModelArray[0].ProblemType);
        StatusDD.setValue(probDetModelArray[0].Status);
        var probModel = new sap.ui.model.json.JSONModel();
        probModel.setData({
            modelData: probDetModelArray
        });
        reportTable.setModel(probModel);
        reportTable.bindRows("/modelData");
        reportTable.sort(reportTable.getColumns()[0]);
        problemComments(ticketNum);
        initializeDialogBox();
        loadAttachmentsTable(ticketNum);
        ////////////////////////////////////////////////////////////////////////
        getSolutionAttachments(ticketNum);
        ////////////////////////////////////////////////////////////////////////	
        function problemComments(ticketNum) {
            console.log("ticketNum: ", ticketNum);
            var viewData = {};
            viewData.EntityName = "ProblemComments";
            viewData.Condition = [{
                ColumnName: "TicketID.TicketID",
                Value: ticketNum
            }];
            viewData.Projection = {
                TicketID: {
                    TicketID: true
                },
                Comments: true,
                UpdatedBy: true,
                UpdatedDateTime: true
            };
            viewData.TimeZone = [{
                ColumnName: "UpdatedDateTime"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone; //ACTIVE_CONFIGURATION_OBJ.TimeZone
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
                success: function(result) {
                    console.log("Into Success: ", result, " result.lenght", result.length);
                    if (result.length > 0) {
                        cmtnTmp = '';
                        for (var a = (result.length); a > 0; a--) {
                            if (a == (result.length)) {
                                cmtnTmp = "Newest Comment: \n";
                                cmtnTmp += "Updated By: " + result[a - 1].UpdatedBy + " on " + result[a - 1].UpdatedDateTime + ": \n" + result[a - 1].Comments + "\n";
                            } else {
                                if (a == (result.length - 1)) {
                                    cmtnTmp += "Old Comments: \n";
                                }
                                cmtnTmp = cmtnTmp + "\nUpdated By: " + result[a - 1].UpdatedBy + " on " + result[a - 1].UpdatedDateTime + ": \n" + result[a - 1].Comments + "\n";
                            }
                        }
                        if (cmtnTmp.length > 500) {
                            cmtRwlenght = parseInt(cmtnTmp.length / 50);
                            console.log('cmtRwlenght: ', cmtRwlenght);
                            problemCommentsTF.setValue(cmtnTmp).addStyleClass("myBlueText");
                            problemCommentsTF.setRows(cmtRwlenght);
                        } else {
                            problemCommentsTF.setValue(cmtnTmp).addStyleClass("myBlueText");
                            problemCommentsTF.setRows(10);
                        }
                    } else {
                        console.log("There are no comments available for this Tickets..");
                    }
                }
            });
        }
        var probAttachModel = new sap.ui.model.json.JSONModel();

        function loadAttachmentsTable(ticketNum) {
                console.log('after the code 111', ticketNum);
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
                        probAttachModel.setData({
                            reportRows: data,
                            reportCols: reportCols
                        });
                        attachmentsTable.setModel(probAttachModel);
                        attachmentsTable.bindAggregation("columns", "/reportCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        attachmentsTable.bindRows("/reportRows");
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
        var imageCellBmr = new sap.ui.commons.layout.MatrixLayoutCell();

        function setDialogComponents(slctdFileNameVar, slctdIdVar, slctedFlTypeVar, entityName) {
            console.log("File Typeeeeee", slctedFlTypeVar);
            fileDialog.removeAllContent();
            fileLayout.removeAllRows();
            fileDialog.removeContent(fileLayout);
            fileLayout.createRow("File Name: " + slctdFileNameVar);
            type = slctedFlTypeVar;
            /*viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;*/
            var fileService = "/" + schemaPackName + "/xsds/report_problem/CommonDownloadFileService.xsjs?Entity="
                //+ "Attachments"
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
                console.log("Placing place");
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
                console.log("in final");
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
            //style : sap.ui.commons.ButtonStyle.Accept,
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var backToMenu = sap.ui.view({
                    viewName: "problem.Home",
                    type: sap.ui.core.mvc.ViewType.JS
                });
                setLayoutRootTree(backToMenu);
                /*homePanel.removeAllContent();
				homePanel.addContent(backToMenu);*/
            }
        });
        var submitUpdateButton = new sap.ui.commons.Button({
            text: "Submit Update",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var prevCmt = problemCommentsTF.getValue();
                var addCmt = addCommentsTF.getValue();
                var prblmType = problemType.getValue();
                var prirtyVal = priorityVal.getValue();
                oController.submitUpdate(addCmt, ticketNum, prevCmt, prblmType, prirtyVal, Status);
                problemComments(ticketNum);
                addCommentsTF.setValue("");
            }
        });
        oFileUploader = new sap.ui.commons.FileUploader({
            name: "Attachments",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: "200px",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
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
                    name: "reqType",
                    value: "update"
                }));
                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name: "ticketNum",
                    value: ticketNum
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
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        // File upload changes -- end
        attachmentsAddButton = new sap.ui.commons.Button({
            text: "Attach",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: "100px",
            height: "26px",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            press: function() {
                oFileUploader.setUploadUrl("/" + schemaPackName + "/xsds/report_problem/ReportProblemUpload.xsjs");
                oFileUploader.upload();
                oFileUploader.setEnabled(false);
                oFileUploader.attachUploadComplete(function(oEvent) {
                    var sResponse = oEvent.getParameter("response");
                    ServerResponse.setText(sResponse);
                    oFileUploader.setValue("");
                    loadAttachmentsTable(ticketNum);
                    oFileUploader.setEnabled(true);
                });
            }
        });
        deleteButton = new sap.ui.commons.Button({
            text: "Delete",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                oController.deleteAttachment();
                loadAttachmentsTable(ticketNum);
                oFileUploader.setValue("");
            }
        });
        attachmentsTable = new sap.ui.table.DataTable({
            width: '1175px',
            visibleRowCount: 4,
            selectionMode: sap.ui.table.SelectionMode.Single,
            toolbar: new sap.ui.commons.Toolbar({
                items: [
                    new sap.ui.commons.TextView({
                        text: "Problem Attachments:  ",
                        style: sap.ui.commons.ButtonStyle.Accept
                    }),
                    oFileUploader, new sap.ui.commons.TextView({
                        text: " "
                    }), attachmentsAddButton, deleteButton
                ]
            }),
            editable: true
        });
        ////////////////////////////////////////////////////////////////////////
        solutionattachmentsTable = new sap.ui.table.DataTable({
            width: '1175px',
            visibleRowCount: 4,
            selectionMode: sap.ui.table.SelectionMode.Single,
        });
        var solAttachModel = new sap.ui.model.json.JSONModel();

        function getSolutionAttachments() {
                console.log("in getSolutionAttachments: ", ticketNum);
                var viewData = {};
                viewData.ticketNum = ticketNum;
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
                    success: function(result) {
                        console.log("completed", result);
                        var viewData1 = {};
                        viewData1.EntityName = "SolutionAttachments";
                        viewData1.Condition = [{
                            ColumnName: "SolutionIDKey",
                            Value: result[0].SolutionID
                        }];
                        viewData1.Projection = {
                            FileName: true,
                            FileType: true,
                            AttachmentID: true
                        };
                        viewData1.schemaName = schemaPackName;
                        viewData1.cdsName = cdsName;
                        viewData1.OrderBy = [{
                            ColumnName: "FileName",
                            Desc: true
                        }];
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewData1),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(data) {
                                solAttachModel.setData({
                                    reportRows: data,
                                    solreportCols: solreportCols
                                });
                                solutionattachmentsTable.setModel(solAttachModel);
                                solutionattachmentsTable.bindAggregation("columns", "/solreportCols/cols", function(sId, oContext) {
                                    var textTV = new sap.ui.commons.TextView();
                                    var bindString = oContext.getProperty("BindingAttribute");
                                    return new sap.ui.table.Column(sId, {
                                        label: "{ColumnName}",
                                        template: textTV.bindText(bindString),
                                        sortProperty: bindString,
                                        filterProperty: bindString
                                    });
                                });
                                solutionattachmentsTable.bindRows("/reportRows");
                            }
                        });
                    }
                });
            }
        var reportTablePanel = new sap.ui.commons.Panel({
            width: "1200px"
        });
        reportTablePanel.setTitle(new sap.ui.core.Title({
            text: "Ticket History"
        }));
        reportTablePanel.removeAllContent();
        reportTablePanel.addContent(reportTable);
        var reportCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        reportCellMLC.setColSpan(6);
        reportCellMLC.addContent(reportTablePanel);
        var attachemtsPanel = new sap.ui.commons.Panel({
            width: "1200px"
        });
        attachemtsPanel.setTitle(new sap.ui.core.Title({
            text: "Problem Attachments"
        }));
        attachemtsPanel.removeAllContent();
        attachemtsPanel.addContent(attachmentsTable);
        var attachMLCCell = new sap.ui.commons.layout.MatrixLayoutCell();
        attachMLCCell.setColSpan(10);
        attachMLCCell.addContent(attachemtsPanel);
        attachmentsTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = attachmentsTable.getModel();
            slctdFileName = data.getProperty("FileName", selectedRowIndex);
            slctdFileType = data.getProperty("FileType", selectedRowIndex);
            slctdId = data.getProperty("AttachmentID", selectedRowIndex);
            console.log("selectdFileName: " + slctdFileName + " selectdFileType: " + slctdFileType + " slctdId: " + slctdId);
            entityName = "Attachments";
            setDialogComponents(slctdFileName, slctdId, slctdFileType, entityName);
            
        });
        
        var Status = StatusDD.getValue();
        if (Status == "Closed") {
            submitUpdateButton.setEnabled(false);
        }
        
        var solutionPanel = new sap.ui.commons.Panel({
            width: "1200px"
        });
        solutionPanel.setTitle(new sap.ui.core.Title({
            text: "Solution Attachments"
        }));
        solutionPanel.removeAllContent();
        solutionPanel.addContent(solutionattachmentsTable);
        var solutionMLCCell = new sap.ui.commons.layout.MatrixLayoutCell();
        solutionMLCCell.setColSpan(10);
        solutionMLCCell.addContent(solutionPanel);
        solutionattachmentsTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = solutionattachmentsTable.getModel();
            slctdFileName = data.getProperty("FileName", selectedRowIndex);
            slctdFileType = data.getProperty("FileType", selectedRowIndex);
            slctdId = data.getProperty("AttachmentID", selectedRowIndex);
            console.log("Check here.....");
            console.log("selectdFileName: " + slctdFileName + " selectdFileType: " + slctdFileType + " slctdId: " + slctdId);
            entityName = "SolutionAttachments";
            setDialogComponents(slctdFileName, slctdId, slctdFileType, entityName);
            //attachmentsAddButton.setEnabled(false);
            //oFileUploader.setValue(slctdFileName);
        });
        ///////////////////////////////////////////////////////////////////////
        detailsLayout.createRow(ticketNumber, ticketNum);
        detailsLayout.createRow(problemTypeL, problemType, StatusL, StatusDD);
        detailsLayout.createRow(priorityL, priorityVal);
        var detailsPanel = new sap.ui.commons.Panel({
            width: "1200px"
        });
        detailsPanel.setTitle(new sap.ui.core.Title({
            text: "Ticket Details"
        }));
        detailsPanel.removeAllContent();
        detailsPanel.addContent(detailsLayout);
        var detailsCell = new sap.ui.commons.layout.MatrixLayoutCell();
        detailsCell.setColSpan(4);
        detailsCell.addContent(detailsPanel);
        commentsLayout.createRow(problemDescriptionL, problemDescriptionTF);
        //layout.createRow();
        //layout.createRow(detailsCell);
        commentsLayout.createRow(problemCommentsL, problemCommentsTF);
        commentsLayout.createRow(addCommentsL, addCommentsTF);
        var commentsPanel = new sap.ui.commons.Panel({
            width: "1200px"
        });
        commentsPanel.setTitle(new sap.ui.core.Title({
            text: "Ticket Description and Comments"
        }));
        commentsPanel.removeAllContent();
        commentsPanel.addContent(commentsLayout);
        var commentsCell = new sap.ui.commons.layout.MatrixLayoutCell();
        commentsCell.setColSpan(4);
        commentsCell.addContent(commentsPanel);

        function setLayoutRootTree(tablePanel) {
                detailsCell.removeAllContent();
                commentsCell.removeAllContent();
                attachMLCCell.removeAllContent();
                reportCellMLC.removeAllContent();
                ///////////////////////////////////////////////////
                solutionMLCCell.removeAllContent();
                ///////////////////////////////////////////////////
                //layout.removeAllContent();
                /*layout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1320px',
				columns : 5,
				widths : [ '120px', '1000px', '100px', '100px', '0px' ]
			});*/
                reportCellMLC.addContent(tablePanel);
            }
            //layout.createRow(divideLine,divideLine1);
            //layout.createRow(' ',' ');
        layout.createRow(detailsCell);
        layout.createRow(commentsCell);
        layout.createRow(attachMLCCell);
        layout.createRow(reportCellMLC);
        layout.createRow(solutionMLCCell);
        layout.createRow(submitUpdateButton);
        //layout.createRow(loadAttachmentsTable);
        //layout.createRow(backButton,submitUpdateButton);
        return layout;
    }
});