var returnedID = "The Value Is Empty";
var attData = '';
var attchArr = [];
var slctdFileName = null;
var slctdFileType = null;
var slctdId = null;
var slctdStatus = null;
var slctdSOPComments = null;
var slctdSOPName = null;
var slctdPrintRecId = null;
var slctdExpirationDate = null;
var slctdParentSOPName = null;
sap.ui.jsview("com.atachi.base.shopfloor.Attachment", {
    /**
     * Specifies the Controller belonging to this View. In the case that it is
     * not implemented, or that "null" is returned, this View does not have a
     * Controller.
     * 
     * @memberOf reportproblem.login
     */
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Attachment";
    },
    /**
     * Is initially called once after the Controller has been instantiated. It
     * is the place where the UI is constructed. Since the Controller is given
     * to this method, its event handlers can be attached right away.
     * 
     * @memberOf reportproblem.login
     */
    createContent: function(oController) {
        console.log('Screen: Attachment.view.js');
        var solutionSearchL, solutionSearchTF, attachemntsL, attachemntsL1, attachemntsL2, attachemntsL3;
        var oFileUploader = null;
        var oFileUploader1 = null;
        var oFileUploader2 = null;
        var oFileUploader3 = null;
        var probAttachModel = new sap.ui.model.json.JSONModel();
        var fileLayout = new sap.ui.commons.layout.MatrixLayout();
        var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var videoHtml = new sap.ui.core.HTML();
        var solID = '';
        var buttonclicd = '';
        var attachmentsAddButton = null;
        var approveButton = null;
        var submitSOPButton = null;
        var reqFrChangesButton = null;
        var reviewedButton = null;
        var reviseButton = null;
        var slctdVersion = null;
        var slctdPrintRequest = null;
        var ExpirationDateLabel = null;
        var ExpirationDateTF = null;
        var ExpirationinDaysLabel = null;
        var ExpirationinDaysTF = null;
        var VersionLabel = null; //; default value is 1
        var VersionTF = null;
        var ParentSOPNameLabel = null;
        var ParentSOPNameTF = null;
        var ReferencingDocuments1Label = null; // ; This documents are not mandatory. The user shall be able to upload the scanned documents
        var ReferencingDocuments1TF = null;
        var ReferencingDocuments2Label = null;
        var ReferencingDocuments2TF = null;
        var ReferencingDocuments3Label = null;
        var ReferencingDocuments3TF = null;
        var CreatedByLabel = null;
        var CreatedByTF = null;
        var ReviewedByLabel = null;
        var ReviewedByTF = null;
        var ApprovedByLabel = null;
        var ApprovedByTF = null;
        var ApprovedDateLabel = null;
        var ApprovedDateTF = null;
        var AgeLabel_In_DaysLabel = null; // (in days) 
        var AgeLabel_In_DaysTF = null;
        var StateLabel = null; // : Active/Obsolete/In Progess.
        var StateTF = null;
        var approvedBy = null;
        var approvedDate = null;
        var ButtonValue = null;
        var sopCreatedBy = null;
        var sopState = null;
        var loggedUserRole = null;
        var requestid = "";
        var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        var ONE_DAY = 1000 * 60 * 60 * 24;
        var attachTable = new sap.ui.table.DataTable({
            title: "SOP Documents",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var eSignResponseTV = new sap.ui.commons.TextView();
        var eSignUserTF = null;
        var eSignUserLabel = new sap.ui.commons.Label({
            text: "User ID :",
            labelFor: "eSignUserTF"
        });
        eSignUserTF = new sap.ui.commons.TextField();
        var eSignPasswordLabel = new sap.ui.commons.Label({
            text: "Password :",
            labelFor: "eSignPasswordTF"
        });
        var eSignPasswordTF = new sap.ui.commons.PasswordField({
            change: function() {
                eSignButton.focus();
            }
        });
        var eSignButton1 = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Sign In"
        });
        eSignButton1.attachPress(function() {
            var eSignData = {};
            var userid = eSignUserTF.getValue();
            var password = eSignPasswordTF.getValue();
            if (userid == '') {
                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
            } else {
                if (password == '') {
                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                } else {
                    if (password == sessionPassword && userid == sessionUserId) {
                        eSignData.UserId = userid;
                        eSignData.Password = password;
                        eSignData.ESign = true;
                        eSignData.schemaName = schemaPackName;
                        eSignData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/login/loginService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(eSignData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(response) {
                                eSignResponseTV.setText("Esign Respose: " + response);
                                if (typeof response === "undefined") {
                                    eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                } else {
                                    if (response === "loginSuccess") {
                                        ButtonValue = reviseButton.getText();
                                        if (validateFeilds()) {
                                            oFileUploader.setUploadUrl("/"+schemaPackName+"/xsds/shopfloor/SOP.xsjs?ButtonValue=" + ButtonValue+"&schemaName="+schemaPackName+"&cdsName="+cdsName);
                                            oFileUploader.upload();
                                            oFileUploader.setEnabled(false);
                                            oFileUploader.attachUploadComplete(function(oEvent) {
                                                var sResponse = oEvent.getParameter("response");
                                                if (oFileUploader1.getValue() != null && oFileUploader1.getValue() != '' && oFileUploader1.getValue() != undefined) {
                                                    oFileUploader1.setUploadUrl("/"+schemaPackName+"/xsds/shopfloor/SOPParentAttachmentsUpload.xsjs?SOPIDReturned=" + sResponse+"&schemaName="+schemaPackName+"&cdsName="+cdsName);
                                                    oFileUploader1.upload();
                                                    oFileUploader1.setEnabled(false);
                                                    oFileUploader1.attachUploadComplete(function(oEvent) {
                                                        oFileUploader1.setValue("");
                                                        var sResponse1 = oEvent.getParameter("response");
                                                        if (oFileUploader2.getValue() != null && oFileUploader2.getValue() != '' && oFileUploader2.getValue() != undefined) {
                                                            oFileUploader2.setUploadUrl("/"+schemaPackName+"/xsds/shopfloor/SOPParentAttachmentsUpload.xsjs?SOPIDReturned=" + sResponse+"&schemaName="+schemaPackName+"&cdsName="+cdsName);
                                                            oFileUploader2.upload();
                                                            oFileUploader2.setEnabled(false);
                                                            oFileUploader2.attachUploadComplete(function(oEvent) {
                                                                if (oFileUploader3.getValue() != null && oFileUploader3.getValue() != '' && oFileUploader3.getValue() != undefined) {
                                                                    oFileUploader3.setUploadUrl("/"+schemaPackName+"/xsds/shopfloor/SOPParentAttachmentsUpload.xsjs?SOPIDReturned=" + sResponse+"&schemaName="+schemaPackName+"&cdsName="+cdsName);
                                                                    oFileUploader3.upload();
                                                                    oFileUploader3.setEnabled(false);
                                                                    oFileUploader3.attachUploadComplete(function(oEvent) {
                                                                        oFileUploader3.setValue("");
                                                                        var sResponse3 = oEvent.getParameter("response");
                                                                        ServerResponse.setText(sResponse3);
                                                                    });
                                                                }
                                                                oFileUploader2.setValue("");
                                                                var sResponse2 = oEvent.getParameter("response");
                                                            });
                                                        }
                                                    });
                                                }
                                                ServerResponse.setText(sResponse);
                                                oFileUploader.setValue("");
                                                attachHistory();
                                                if (slctdId != null && slctdId != '' && slctdId != undefined) {
                                                    getAttachHistory(slctdId);
                                                    getAttachDownloadHistory(slctdId);
                                                    getReferenceDocHistory(slctdId);
                                                    getPrintRequestManagement(slctdId);
                                                }
                                                oFileUploader.setEnabled(true);
                                                resetGlobalVars();
                                            });
                                            approveButton.setEnabled(true);
                                            reqFrChangesButton.setEnabled(true);
                                            getRoles();
                                        }
                                        eSignDialog.close();
                                    } else {
                                        eSignResponseTV.setText("Esign Respose: " + response);
                                    }
                                }
                            },
                            error: function(response) {
                                eSignResponseTV.setText("Esign Respose: " + response);
                            },
                        });
                    } else {
                        eSignResponseTV.setText("Invalid User Id or Password.");
                    }
                }
            }
        });
        var eSignButton = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Sign In"
        });
        eSignButton.attachPress(function() {
            var eSignData = {};
            var userid = eSignUserTF.getValue();
            var password = eSignPasswordTF.getValue();
            if (userid == '') {
                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
            } else {
                if (password == '') {
                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                } else {
                    if (password == sessionPassword && userid == sessionUserId) {
                        eSignData.UserId = userid;
                        eSignData.Password = password;
                        eSignData.ESign = true;
                        eSignData.schemaName = schemaPackName;
                        eSignData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/login/loginService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(eSignData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(response) {
                                eSignResponseTV.setText("Esign Respose: " + response);
                                if (typeof response === "undefined") {
                                    eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                } else {
                                    if (response === "loginSuccess") {
                                        documentPrintButton.setEnabled(false);
                                        eSignResponseTV.setText("Esign Respose1: " + response);
                                        var url = "https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/printviewer/web/viewer.html?file=https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/viewer/";
                                        url = url + schemaPackName + "/SOP/SOPAttachmentsID/" + slctdId + "/" + sessionUserId + "/" + approvedBy + "/" + approvedDate + "/FileData/PrintDoc";
                                        window.open(url);
                                        updateSOP(slctdFileName, slctdFileType, slctdId, 'Print Done', '', '', slctdPrintRecId);
                                        getPrintRequestManagement(slctdId);
                                        eSignDialog.close();
                                    } else {
                                        eSignResponseTV.setText("Esign Respose: " + response);
                                    }
                                }
                            },
                            error: function(response) {
                                eSignResponseTV.setText("Esign Respose: " + response);
                            },
                        });
                    } else {
                        eSignResponseTV.setText("Invalid User Id or Password.");
                    }
                }
            }
        });
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        var eSignDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '490px',
            columns: 3,
            widths: ['150px', '160px', '180px']
        });
        var eSignDialog = new sap.ui.commons.Dialog();
        eSignDialog.setKeepInWindow(true);
        eSignDialog.setWidth("500px");
        eSignDialog.setHeight("300px");
        eSignDialog.addButton(buttonClose);
        eSignDialog.setDefaultButton(buttonClose);
        var conModel = new sap.ui.model.json.JSONModel();
        var recipientsList = 'kishore@atachisystems.com';
        attachemntsCols = {
            "cols1": [{
                "ColumnName": "ID",
                "BindingAttribute": "SOPAttachmentsID",
                "width": "130px"
            }, {
                "ColumnName": "SOP Name",
                "BindingAttribute": "SOPName",
                "width": "130px"
            }, {
                "ColumnName": "File Name",
                "BindingAttribute": "FileName",
                "width": "130px"
            }, {
                "ColumnName": "Expiration Date",
                "BindingAttribute": "ExpirationDate",
                "width": "130px"
            }, {
                "ColumnName": "Parent SOP Name",
                "BindingAttribute": "ParentSOPName",
                "width": "130px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "130px"
            }, {
                "ColumnName": "File Type",
                "BindingAttribute": "FileType",
                "width": "80px"
            }, {
                "ColumnName": "Created By",
                "BindingAttribute": "CreatedBy",
                "width": "100px"
            }, {
                "ColumnName": "Created Date",
                "BindingAttribute": "CreatedDate",
                "width": "130px"
            }, {
                "ColumnName": "Reviewed By",
                "BindingAttribute": "ReviewedBy",
                "width": "100px"
            }, {
                "ColumnName": "Reviewed Date",
                "BindingAttribute": "ReviewedDate",
                "width": "130px"
            }, {
                "ColumnName": "Approved By",
                "BindingAttribute": "ApprovedBy",
                "width": "100px"
            }, {
                "ColumnName": "Approved Date",
                "BindingAttribute": "ApprovedDate",
                "width": "130px"
            }, {
                "ColumnName": "SOP Age",
                "BindingAttribute": "SOPAge",
                "width": "80px"
            }, {
                "ColumnName": "State",
                "BindingAttribute": "State",
                "width": "80px"
            }, {
                "ColumnName": "Version",
                "BindingAttribute": "Version",
                "width": "80px"
            }]
        };
        var attachmentsHistoryTable = new sap.ui.table.DataTable({
            title: "SOP History",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        attachemntsHistoryCols = {
            "cols1": [{
                "ColumnName": "ID",
                "BindingAttribute": "SOPID",
                "width": "130px"
            }, {
                "ColumnName": "File Name",
                "BindingAttribute": "FileName",
                "width": "130px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "130px"
            }, {
                "ColumnName": "File Type",
                "BindingAttribute": "FileType",
                "width": "130px"
            }, {
                "ColumnName": "Comments",
                "BindingAttribute": "Comments",
                "width": "130px"
            }, {
                "ColumnName": "ModifiedDate",
                "BindingAttribute": "ModifiedDate",
                "width": "130px"
            }, {
                "ColumnName": "User ID",
                "BindingAttribute": "UserID",
                "width": "130px"
            }]
        };
        var attachmentsDownloadHistoryTable = new sap.ui.table.DataTable({
            title: "SOP Download History",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        attachemntsDownloadHistoryCols = {
            "cols1": [{
                "ColumnName": "ID",
                "BindingAttribute": "SOPID",
                "width": "130px"
            }, {
                "ColumnName": "File Name",
                "BindingAttribute": "FileName",
                "width": "130px"
            }, {
                "ColumnName": "File Type",
                "BindingAttribute": "FileType",
                "width": "130px"
            }, {
                "ColumnName": "Downloaded Date",
                "BindingAttribute": "DownloadedDate",
                "width": "130px"
            }, {
                "ColumnName": "Downloaded By",
                "BindingAttribute": "DownloadedBy",
                "width": "130px"
            }]
        };
        var ReferencingDocumentsTable = new sap.ui.table.DataTable({
            title: "SOP Reference Document History",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        ReferencingDocumentsTableCols = {
            "cols1": [{
                "ColumnName": "ID",
                "BindingAttribute": "SOPAttachmentsID",
                "width": "130px"
            }, {
                "ColumnName": "File Name",
                "BindingAttribute": "FileName",
                "width": "130px"
            }, {
                "ColumnName": "File Type",
                "BindingAttribute": "FileType",
                "width": "130px"
            }, {
                "ColumnName": "User ID",
                "BindingAttribute": "UserID",
                "width": "130px"
            }]
        };
        var SOPPrintMangemetTable = new sap.ui.table.DataTable({
            title: "SOP Print Mangemet",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        SOPPrintMangemetTableCols = {
            "cols1": [{
                "ColumnName": "Print ID",
                "BindingAttribute": "PrintReqD",
                "width": "130px"
            }, {
                "ColumnName": "SOP ID",
                "BindingAttribute": "SOPAttachmentsID",
                "width": "130px"
            }, {
                "ColumnName": "SOP Name",
                "BindingAttribute": "SOPName",
                "width": "130px"
            }, {
                "ColumnName": "Requested By",
                "BindingAttribute": "RequestedBy",
                "width": "130px"
            }, {
                "ColumnName": "Requested Date",
                "BindingAttribute": "RequestedDate",
                "width": "130px"
            }, {
                "ColumnName": "Approved By",
                "BindingAttribute": "ApprovedBy",
                "width": "130px"
            }, {
                "ColumnName": "Approved Date",
                "BindingAttribute": "ApprovedDate",
                "width": "130px"
            }, {
                "ColumnName": "Denied By",
                "BindingAttribute": "DeniedBy",
                "width": "130px"
            }, {
                "ColumnName": "Denied Date",
                "BindingAttribute": "DeniedDate",
                "width": "130px"
            }, {
                "ColumnName": "Comments",
                "BindingAttribute": "Comments",
                "width": "130px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "130px"
            }, {
                "ColumnName": "Print Status",
                "BindingAttribute": "PrintStatus",
                "width": "130px"
            }]
        };
        solutionID = new sap.ui.commons.TextView({
            text: "Solution ID:",
            design: sap.ui.commons.TextViewDesign.H1
        });
        var documentPrintButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                addESignatureContents();
            }
        });
        var commentArea = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '350px'
        });
        var commentLabel = new sap.ui.commons.Label({ text: "Comments: " });
        var RFPcommentArea = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '350px'
        });
        var RFPcommentLabel = new sap.ui.commons.Label({ text: "Comments: " });
        var ADcommentArea = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '350px'
        });
        var ADcommentLabel = new sap.ui.commons.Label({ text: "Comments: " });
        var notifiedTo = new sap.ui.commons.Label({
            text: "Notification will Send To:",
            labelFor: "notifiedToTV",
        });
        var notifiedToTV = new sap.ui.commons.TextView();
        notifiedToTV.setText("muraly@atachisystems.com");
        var ncrDialog = new sap.ui.commons.Dialog();
        ncrDialog.setKeepInWindow(true);
        ncrDialog.setWidth("530px");
        ncrDialog.setHeight("330px");
        ncrDialog.setTitle("Approve / Deny Print");
        var apprvePrintButton = new sap.ui.commons.Button({
            text: "Approve / Deny Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                var ncrDialogLayout = new sap.ui.commons.layout.MatrixLayout({
                    layoutFixed: true,
                    width: '500px',
                    columns: 2,
                    widths: ['150px', '350px']
                });
                ncrDialogLayout.createRow(notifiedTo, notifiedToTV);
                ncrDialogLayout.createRow(ADcommentLabel, ADcommentArea);
                ncrDialogLayout.createRow(denyPrint, closeNCR);
                ncrDialog.addContent(ncrDialogLayout);
                ncrDialog.open();
            }
        });
        var closeNCR = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Approve",
            press: function() {
                if (ADcommentArea.getValue() == null || ADcommentArea.getValue() == '' || ADcommentArea.getValue() == undefined) {
                    mbox("WARNING", "Comments", 'Comments Feild Should not be Empty.');
                } else {
                    updateSOP(slctdFileName, slctdFileType, slctdId, "Approve Print", ADcommentArea.getValue(), "", '');
                    updateSOPApprovalStatus();
                    ADcommentArea.setValue("");
                    ncrDialog.close();
                    attachHistory();
                    getPrintRequestManagement(slctdId);
                }
            }
        });
        var denyPrint = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Deny Print",
            press: function() {
                if (ADcommentArea.getValue() == null || ADcommentArea.getValue() == '' || ADcommentArea.getValue() == undefined) {
                    mbox("WARNING", "Comments", 'Comments Feild Should not be Empty.');
                } else {
                    updateSOP(slctdFileName, slctdFileType, slctdId, "Deny Print", ADcommentArea.getValue(), "", '');
                    ADcommentArea.setValue("");
                    ncrDialog.close();
                    attachHistory();
                    getPrintRequestManagement(slctdId);
                }
            }
        });
        var reqPrintDialog = new sap.ui.commons.Dialog();
        reqPrintDialog.setKeepInWindow(true);
        reqPrintDialog.setWidth("530px");
        reqPrintDialog.setHeight("330px");
        reqPrintDialog.setTitle("Request Print Button");
        var reqPrintButton = new sap.ui.commons.Button({
            text: "Request For Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                reqPrintButton.setEnabled(false);
                var ncrDialogLayout = new sap.ui.commons.layout.MatrixLayout({
                    layoutFixed: true,
                    width: '500px',
                    columns: 2,
                    widths: ['150px', '350px']
                });
                ncrDialogLayout.createRow(notifiedTo, notifiedToTV);
                ncrDialogLayout.createRow(RFPcommentLabel, RFPcommentArea);
                ncrDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), requestPrintDB);
                reqPrintDialog.addContent(ncrDialogLayout);
                reqPrintDialog.open();
            }
        });
        var requestPrintDB = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Submit",
            press: function() {
                if (RFPcommentArea.getValue() == null || RFPcommentArea.getValue() == '' || RFPcommentArea.getValue() == undefined) {
                    mbox("WARNING", "Comments", 'Comments Feild Should not be Empty.');
                } else {
                    updateSOP(slctdFileName, slctdFileType, slctdId, "Request For Print", RFPcommentArea.getValue(), "", '');
                    RFPcommentArea.setValue("");
                    reqPrintDialog.close();
                    attachHistory();
                    getPrintRequestManagement(slctdId);
                }
            }
        });
        reviseButton = new sap.ui.commons.Button({
            text: "Revise",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                reviseESignatureContents();
            }
        });
        ExpirationDateLabel = new sap.ui.commons.Label({
            text: "Expiration Date:",
            required: true,
            labelFor: "ExpirationDateTF"
        });
        ExpirationDateTF = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValue1",
                type: new sap.ui.model.type.Date({ pattern: "MMM dd, yyyy", strictParsing: true })
            }
        }).setTooltip("Select From Date");
        ExpirationDateTF.attachChange(function(oEvent) {
            var date1_ms = new Date(ExpirationDateTF.getValue()).getTime();
            var date2_ms = new Date().getTime();
            if (date1_ms < date2_ms) {
                mbox("ERROR", "Expiration Date", "Please Select Valid Date !");
                ExpirationDateTF.setValue('');
                ExpirationinDaysTF.setValue('');
            } else {
                // Calculate the difference in milliseconds
                var difference_ms = Math.abs(date1_ms - date2_ms)
                var daysDef = Math.round(difference_ms / ONE_DAY);
                ExpirationinDaysTF.setValue(parseInt(daysDef) + 1);
                startDatePickerFlage = false;
                if (oEvent.getParameter("invalidValue")) {
                    oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Expiration Date", "Please select correct Date !");
                } else {
                    oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                    startDatePickerFlage = true;
                }
            }
        });
        ExpirationinDaysLabel = new sap.ui.commons.Label({
            text: "Expiration Days:",
            labelFor: "ExpirationinDaysTF"
        });
        ExpirationinDaysTF = new sap.ui.commons.TextField({
            tooltip: 'Please Enter ExpirationinDaysTF'
        });
        ExpirationinDaysTF.attachChange(function(oEvent) {
            if (ExpirationinDaysTF.getValue() != null && ExpirationinDaysTF.getValue() != '') {
                if (parseInt(ExpirationinDaysTF.getValue()) < 1) {
                    mbox("ERROR", "Expiration Days", "Please Select Valid Days");
                    ExpirationDateTF.setValue('');
                    ExpirationinDaysTF.setValue('');
                } else {
                    var PlannedDate = new Date().setDate(new Date().getDate() + parseInt(ExpirationinDaysTF.getValue()));
                    var dd = new Date(PlannedDate).getDate();
                    var mm = new Date(PlannedDate).getMonth();
                    var y = new Date(PlannedDate).getFullYear();
                    var formtdDate = monthNames[mm] + ' ' + dd + ', ' + y;
                    ExpirationDateTF.setValue(formtdDate);
                }
            }
        });
        VersionLabel = new sap.ui.commons.Label({
            text: "Version:",
            required: true,
            labelFor: "VersionTF"
        });
        VersionTF = new sap.ui.commons.TextField({
            tooltip: 'Please Enter Version',
            value: '1',
            editable: false
        });
        ParentSOPNameLabel = new sap.ui.commons.Label({
            text: "Reference Document:",
            labelFor: "ReferencingDocuments1TF"
        });
        ParentSOPNameTF = new sap.ui.commons.TextField({
            tooltip: 'ParentSOPNameTF'
        });
        ReferencingDocuments1Label = new sap.ui.commons.Label({
            text: "Referencing Documents 1:",
            labelFor: "ReferencingDocuments1TF"
        });
        ReferencingDocuments1TF = new sap.ui.commons.TextField({
            tooltip: 'Please Select Referencing Documents 1'
        });
        ReferencingDocuments2Label = new sap.ui.commons.Label({
            text: "Referencing Documents 2:",
            labelFor: "ReferencingDocuments1TF"
        });
        ReferencingDocuments1TF = new sap.ui.commons.TextField({
            tooltip: 'Please Select Referencing Documents 2'
        });
        ReferencingDocuments3Label = new sap.ui.commons.Label({
            text: "Referencing Documents 3:",
            labelFor: "ReferencingDocuments3TF"
        });
        ReferencingDocuments3TF = new sap.ui.commons.TextField({
            tooltip: 'Please Select Referencing Documents 3'
        });
        var SOPNameL = new sap.ui.commons.Label({
            text: "SOP Name:",
            required: true,
            labelFor: "SOPNameTF"
        });
        var SOPNameTF = new sap.ui.commons.TextField({
            tooltip: 'Please Enter SOP Name',
            change: function(oEvent) {
                if (SOPNameTF.getValue().length > 16) {
                    mbox("ERROR", "SOP Name", 'SOP Name must be equals or less than 16 characters');
                    SOPNameTF.setValue();
                }
            }
        });
        var cmtText = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '150px',
            height: '100px'
        });
        var cmtTextL = new sap.ui.commons.Label({
            text: "SOP Comments:",
            required: true,
            labelFor: "cmtText"
        });
        var viewDoc = new sap.ui.commons.Button({
            text: "View Doc",
            style: sap.ui.commons.ButtonStyle.Accept,
            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
            press: function() {
                window.open("https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/ViewerJS/#../viewer/" + schemaPackName + "/SOP/SOPAttachmentsID/" + slctdId + "/" + sessionUserId + "/" + approvedBy + "/" + approvedDate + "/FileData/ViewDoc");
            }
        });
        //*****************************************************************
        // 3 atta
        // Additional attachments - end
        submitSOPButton = new sap.ui.commons.Button({
            text: "Submit SOP",
            style: sap.ui.commons.ButtonStyle.Accept,
            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
            press: function() {
                if (validateFeilds()) {
                    oFileUploader.setUploadUrl("/"+schemaPackName+"/xsds/shopfloor/SOP.xsjs?schemaName="+schemaPackName+"&cdsName="+cdsName);
                    oFileUploader.upload();
                    oFileUploader.setEnabled(false);
                    oFileUploader.attachUploadComplete(function(oEvent) {
                        var sResponse = oEvent.getParameter("response");
                        if (oFileUploader1.getValue() != null && oFileUploader1.getValue() != '' && oFileUploader1.getValue() != undefined) {
                            oFileUploader1.setUploadUrl("/"+schemaPackName+"/xsds/shopfloor/SOPParentAttachmentsUpload.xsjs?SOPIDReturned=" + sResponse+"&schemaName="+schemaPackName+"&cdsName="+cdsName);
                            oFileUploader1.upload();
                            oFileUploader1.setEnabled(false);
                            oFileUploader1.attachUploadComplete(function(oEvent) {
                                oFileUploader1.setValue("");
                                var sResponse1 = oEvent.getParameter("response");
                                if (oFileUploader2.getValue() != null && oFileUploader2.getValue() != '' && oFileUploader2.getValue() != undefined) {
                                    oFileUploader2.setUploadUrl("/"+schemaPackName+"/xsds/shopfloor/SOPParentAttachmentsUpload.xsjs?SOPIDReturned=" + sResponse+"&schemaName="+schemaPackName+"&cdsName="+cdsName);
                                    oFileUploader2.upload();
                                    oFileUploader2.setEnabled(false);
                                    oFileUploader2.attachUploadComplete(function(oEvent) {
                                        if (oFileUploader3.getValue() != null && oFileUploader3.getValue() != '' && oFileUploader3.getValue() != undefined) {
                                            oFileUploader3.setUploadUrl("/"+schemaPackName+"/xsds/shopfloor/SOPParentAttachmentsUpload.xsjs?SOPIDReturned=" + sResponse+"&schemaName="+schemaPackName+"&cdsName="+cdsName);
                                            oFileUploader3.upload();
                                            oFileUploader3.setEnabled(false);
                                            oFileUploader3.attachUploadComplete(function(oEvent) {
                                                oFileUploader3.setValue("");
                                                var sResponse3 = oEvent.getParameter("response");
                                                ServerResponse.setText(sResponse3);
                                            });
                                        }
                                        oFileUploader2.setValue("");
                                        var sResponse2 = oEvent.getParameter("response");
                                    });
                                }
                            });
                            //Other File Uploads - end 
                        }
                        ServerResponse.setText(sResponse);
                        oFileUploader.setValue("");
                        attachHistory();
                        if (slctdId != null && slctdId != '' && slctdId != undefined) {
                            getAttachHistory(slctdId);
                            getAttachDownloadHistory(slctdId);
                            getReferenceDocHistory(slctdId);
                            getPrintRequestManagement(slctdId);
                        }
                        oFileUploader.setEnabled(true);
                        resetGlobalVars();
                    });
                    getRoles();
                }
            }
        });
        approveButton = new sap.ui.commons.Button({
            text: "Approve SOP",
            style: sap.ui.commons.ButtonStyle.Accept,
            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
            press: function() {
                if (slctdFileName != null && slctdFileName != '' && slctdFileName != undefined) {
                    updateSOP(slctdFileName, slctdFileType, slctdId, "Approved", cmtText.getValue(), slctdSOPName, '');
                    attachHistory();
                    getAttachHistory(slctdId);
                    getAttachDownloadHistory(slctdId);
                    getReferenceDocHistory(slctdId);
                    getPrintRequestManagement(slctdId);
                    getRoles();
                    approveButton.setEnabled(false);
                }
            }
        });
        reqFrChangesButton = new sap.ui.commons.Button({
            text: "Request For Change",
            style: sap.ui.commons.ButtonStyle.Accept,
            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
            press: function() {
                if (slctdStatus != null && slctdStatus != '' && slctdStatus != undefined && (slctdStatus == 'Waiting For Approval' || slctdStatus == 'Request For Change' || slctdStatus == 'Waiting For Review')) {
                    updateSOP(slctdFileName, slctdFileType, slctdId, "Request For Change", cmtText.getValue(), "", '');
                    attachHistory();
                    getAttachHistory(slctdId);
                    getAttachDownloadHistory(slctdId);
                    getReferenceDocHistory(slctdId);
                    getPrintRequestManagement(slctdId);
                    getRoles();
                }
            }
        });
        reviewedButton = new sap.ui.commons.Button({
            text: "Reviewed",
            style: sap.ui.commons.ButtonStyle.Accept,
            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
            press: function() {
                if (slctdStatus != null && slctdStatus != '' && slctdStatus != undefined && (slctdStatus == 'Waiting For Approval' || slctdStatus == 'Request For Change' || slctdStatus == 'Waiting For Review')) {
                    updateSOP(slctdFileName, slctdFileType, slctdId, "Waiting For Approval", cmtText.getValue(), "", '');
                    updateReviewStatus();
                    attachHistory();
                    getAttachHistory(slctdId);
                    getAttachDownloadHistory(slctdId);
                    getReferenceDocHistory(slctdId);
                    getPrintRequestManagement(slctdId);
                    getRoles();
                }
            }
        });
        //Roles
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
                if (SOPNameTF.getValue() == undefined || SOPNameTF.getValue() == '' || SOPNameTF.getValue() == null) {
                    mbox("WARNING", "SOP Name", "SOP Name Should Not be Empty.");
                    oFileUploader.setValue('');
                    return false;
                } else if (cmtText.getValue() == undefined || cmtText.getValue() == '' || cmtText.getValue() == null) {
                    mbox("WARNING", "SOP Comments", "Comments Should Not be Empty.");
                    oFileUploader.setValue('');
                    return false;
                } else if (ExpirationDateTF.getValue() == undefined || ExpirationDateTF.getValue() == '' || ExpirationDateTF.getValue() == null) {
                    mbox("WARNING", "Expiration Date", "Expiration Date Should Not be Empty.");
                    oFileUploader.setValue('');
                    return false;
                } else if (ParentSOPNameTF.getValue() != undefined && ParentSOPNameTF.getValue() != '' && ParentSOPNameTF.getValue() != null) {
                    if (ParentSOPNameTF.getValue() == SOPNameTF.getValue()) {
                        mbox("WARNING", "Parent SOP Name", "SOP Name and Parent SOP Name should not be same.");
                        oFileUploader.setValue('');
                        return false;
                    } else {
                        isFileSelected = true;
                        oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                            name: "sessionUserId",
                            value: sessionUserId
                        }));
                        oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                            name: "SOPNameTF",
                            value: SOPNameTF.getValue()
                        }));
                        oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                            name: "ExpirationDateTF",
                            value: ExpirationDateTF.getValue()
                        }));
                        oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                            name: "VersionTF",
                            value: VersionTF.getValue()
                        }));
                        oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                            name: "comments",
                            value: cmtText.getValue()
                        }));
                        oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                            name: "ParentSOPNameTF",
                            value: ParentSOPNameTF.getValue()
                        }));
                        oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                            name: "Status",
                            value: slctdStatus
                        }));
                        if (slctdFileName != null && slctdFileName != '' && slctdFileName != undefined) {
                            oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "slctdId",
                                value: slctdId
                            }));
                            oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                name: "slctdFileName",
                                value: slctdFileName
                            }));
                        }
                    }
                } else {
                    isFileSelected = true;
                    oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "sessionUserId",
                        value: sessionUserId
                    }));
                    oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "SOPNameTF",
                        value: SOPNameTF.getValue()
                    }));
                    oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "ExpirationDateTF",
                        value: ExpirationDateTF.getValue()
                    }));
                    oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "VersionTF",
                        value: VersionTF.getValue()
                    }));
                    oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "comments",
                        value: cmtText.getValue()
                    }));
                    oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "ParentSOPNameTF",
                        value: ParentSOPNameTF.getValue()
                    }));
                    oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "Status",
                        value: slctdStatus
                    }));
                    if (slctdFileName != null && slctdFileName != '' && slctdFileName != undefined) {
                        oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                            name: "slctdId",
                            value: slctdId
                        }));
                        oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                            name: "slctdFileName",
                            value: slctdFileName
                        }));
                    }
                }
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
        // additional attachments - start
        oFileUploader1 = new sap.ui.commons.FileUploader({
            name: "Attachments",
            maximumFileSize: 300,
            mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
            fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
            uploadOnChange: false,
            multiple: false,
            fileSizeExceed: function(oEvent) {
                var sName = oEvent.getParameter("fileName");
                var fSize = oEvent.getParameter("fileSize");
                var fLimit = oFileUploader1.getMaximumFileSize();
                sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
            },
            change: function(oEvent) {
                if (SOPNameTF.getValue() == undefined || SOPNameTF.getValue() == '' || SOPNameTF.getValue() == null) {
                    mbox("WARNING", "SOP Name", "SOP Name Should Not be Empty.");
                    oFileUploader1.setValue('');
                    return false;
                } else if (cmtText.getValue() == undefined || cmtText.getValue() == '' || cmtText.getValue() == null) {
                    mbox("WARNING", "SOP Comments", "Comments Should Not be Empty.");
                    oFileUploader1.setValue('');
                    return false;
                } else if (ExpirationDateTF.getValue() == undefined || ExpirationDateTF.getValue() == '' || ExpirationDateTF.getValue() == null) {
                    mbox("WARNING", "Expiration Date", "Expiration Date Should Not be Empty.");
                    oFileUploader1.setValue('');
                    return false;
                } else {
                    isFileSelected = true;
                    oFileUploader1.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "sessionUserId",
                        value: sessionUserId
                    }));
                    oFileUploader1.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "SOPNameTF",
                        value: SOPNameTF.getValue()
                    }));
                    oFileUploader1.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "ParentSOPNameTF",
                        value: ParentSOPNameTF.getValue()
                    }));
                }
            },
            typeMissmatch: function(oEvent) {
                var sName = oEvent.getParameter("fileName");
                var sType = oEvent.getParameter("fileType");
                var sMimeType = oFileUploader1.getMimeType();
                if (!sMimeType) {
                    sMimeType = oFileUploader1.getFileType();
                }
                sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
            },
        });
        //2 atta
        oFileUploader2 = new sap.ui.commons.FileUploader({
            name: "Attachments",
            maximumFileSize: 300,
            mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
            fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
            uploadOnChange: false,
            multiple: false,
            fileSizeExceed: function(oEvent) {
                var sName = oEvent.getParameter("fileName");
                var fSize = oEvent.getParameter("fileSize");
                var fLimit = oFileUploader2.getMaximumFileSize();
                sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
            },
            change: function(oEvent) {
                if (SOPNameTF.getValue() == undefined || SOPNameTF.getValue() == '' || SOPNameTF.getValue() == null) {
                    mbox("WARNING", "SOP Name", "SOP Name Should Not be Empty.");
                    oFileUploader2.setValue('');
                    return false;
                } else if (cmtText.getValue() == undefined || cmtText.getValue() == '' || cmtText.getValue() == null) {
                    mbox("WARNING", "SOP Comments", "Comments Should Not be Empty.");
                    oFileUploader2.setValue('');
                    return false;
                } else if (ExpirationDateTF.getValue() == undefined || ExpirationDateTF.getValue() == '' || ExpirationDateTF.getValue() == null) {
                    mbox("WARNING", "Expiration Date", "Expiration Date Should Not be Empty.");
                    oFileUploader2.setValue('');
                    return false;
                } else {
                    oFileUploader2.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "sessionUserId",
                        value: sessionUserId
                    }));
                    oFileUploader2.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "SOPNameTF",
                        value: SOPNameTF.getValue()
                    }));
                    oFileUploader2.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "ParentSOPNameTF",
                        value: ParentSOPNameTF.getValue()
                    }));
                }
            },
            typeMissmatch: function(oEvent) {
                var sName = oEvent.getParameter("fileName");
                var sType = oEvent.getParameter("fileType");
                var sMimeType = oFileUploader2.getMimeType();
                if (!sMimeType) {
                    sMimeType = oFileUploader2.getFileType();
                }
                sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
            },
        });
        oFileUploader3 = new sap.ui.commons.FileUploader({
            name: "Attachments",
            maximumFileSize: 300,
            mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
            fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
            uploadOnChange: false,
            multiple: false,
            fileSizeExceed: function(oEvent) {
                var sName = oEvent.getParameter("fileName");
                var fSize = oEvent.getParameter("fileSize");
                var fLimit = oFileUploader3.getMaximumFileSize();
                sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
            },
            change: function(oEvent) {
                if (SOPNameTF.getValue() == undefined || SOPNameTF.getValue() == '' || SOPNameTF.getValue() == null) {
                    mbox("WARNING", "SOP Name", "SOP Name Should Not be Empty.");
                    oFileUploader3.setValue('');
                    return false;
                } else if (ExpirationDateTF.getValue() == undefined || ExpirationDateTF.getValue() == '' || ExpirationDateTF.getValue() == null) {
                    mbox("WARNING", "Expiration Date", "Expiration Date Should Not be Empty.");
                    oFileUploader3.setValue('');
                    return false;
                } else if (cmtText.getValue() == undefined || cmtText.getValue() == '' || cmtText.getValue() == null) {
                    mbox("WARNING", "SOP Comments", "Comments Should Not be Empty.");
                    oFileUploader3.setValue('');
                    return false;
                } else {
                    oFileUploader3.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "sessionUserId",
                        value: sessionUserId
                    }));
                    oFileUploader3.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "SOPNameTF",
                        value: SOPNameTF.getValue()
                    }));
                    oFileUploader3.addParameter(new sap.ui.unified.FileUploaderParameter({
                        name: "ParentSOPNameTF",
                        value: ParentSOPNameTF.getValue()
                    }));
                }
            },
            typeMissmatch: function(oEvent) {
                var sName = oEvent.getParameter("fileName");
                var sType = oEvent.getParameter("fileType");
                var sMimeType = oFileUploader3.getMimeType();
                if (!sMimeType) {
                    sMimeType = oFileUploader3.getFileType();
                }
                sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
            },
        });
        //*****************************************************************
        attachemntsL = new sap.ui.commons.Label({
            text: "Attachments:",
            required: true,
            labelFor: "oFileUploader"
        });
        attachemntsL1 = new sap.ui.commons.Label({
            text: "Attachments1:",
            labelFor: "oFileUploader"
        });
        attachemntsL2 = new sap.ui.commons.Label({
            text: "Attachments2:",
            labelFor: "oFileUploader"
        });
        attachemntsL3 = new sap.ui.commons.Label({
            text: "Attachments3:",
            labelFor: "oFileUploader"
        });
        // creating layout for login ui.
        var Layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1010px',
            columns: 5,
            widths: ['140px', '550px', '110px', '80px', '300px']
        });
        AttachmentCell = new sap.ui.commons.layout.MatrixLayoutCell();
        AttachmentCell.setColSpan(6);
        buttonCell = new sap.ui.commons.layout.MatrixLayoutCell();
        buttonCell.setColSpan(6);
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        resetAllFields();
        resetGlobalVars();
        initializeDialogBox();
        attachHistory();
        getRoles();
        getApplicationUserEmail();
        attachTable.attachRowSelect(function(event) {
            if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'Submitter') {
                submitSOPButton.setEnabled(true);
                reqFrChangesButton.setEnabled(false);
                approveButton.setEnabled(false);
                reviseButton.setEnabled(false);
                viewDoc.setEnabled(true);
                reqPrintButton.setEnabled(false);
                apprvePrintButton.setEnabled(false);
            } else if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'Reviewer') {
                reqFrChangesButton.setEnabled(true);
                viewDoc.setEnabled(true);
                submitSOPButton.setEnabled(false);
                approveButton.setEnabled(false);
                reviseButton.setEnabled(false);
                reqPrintButton.setEnabled(false);
                apprvePrintButton.setEnabled(false);
            } else if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'Approver') {
                submitSOPButton.setEnabled(false);
                reqFrChangesButton.setEnabled(true);
                approveButton.setEnabled(true);
                reviseButton.setEnabled(false);
                viewDoc.setEnabled(true);
                reqPrintButton.setEnabled(false);
                apprvePrintButton.setEnabled(false);
            } else if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'PrintApprover') {
                submitSOPButton.setEnabled(false);
                reqFrChangesButton.setEnabled(false);
                approveButton.setEnabled(false);
                reviseButton.setEnabled(false);
                viewDoc.setEnabled(true);
                reqPrintButton.setEnabled(false);
                apprvePrintButton.setEnabled(false);
            } else {
                submitSOPButton.setEnabled(true);
                approveButton.setEnabled(true);
                reqFrChangesButton.setEnabled(true);
                reviseButton.setEnabled(true);
            }
            var selectedRowIndex = event.getParameter("rowContext");
            var data = attachTable.getModel();
            slctdFileName = data.getProperty("FileName", selectedRowIndex);
            slctdFileType = data.getProperty("FileType", selectedRowIndex);
            slctdId = data.getProperty("SOPAttachmentsID", selectedRowIndex);
            slctdStatus = data.getProperty("Status", selectedRowIndex);
            slctdSOPName = data.getProperty("SOPName", selectedRowIndex);
            slctdSOPComments = data.getProperty("Comments", selectedRowIndex);
            slctdExpirationDate = data.getProperty("ExpirationDate", selectedRowIndex);
            slctdParentSOPName = data.getProperty("ParentSOPName", selectedRowIndex);
            slctdVersion = data.getProperty("Version", selectedRowIndex);
            slctdPrintRequest = data.getProperty("PrintRequest", selectedRowIndex);
            sopCreatedBy = data.getProperty("CreatedBy", selectedRowIndex);
            sopState = data.getProperty("State", selectedRowIndex);
            if (slctdPrintRequest != null && slctdPrintRequest != '' && slctdPrintRequest != undefined && slctdPrintRequest == 'Approve Print') {
                documentPrintButton.setEnabled(true);
            } else if (slctdPrintRequest != null && slctdPrintRequest != '' && slctdPrintRequest != undefined && slctdPrintRequest == 'Request For Print') {
                documentPrintButton.setEnabled(false);
            } else {
                documentPrintButton.setEnabled(false);
            }
            if (slctdStatus != null && slctdStatus != '' && slctdStatus != undefined && slctdStatus == 'Approved') {
                submitSOPButton.setEnabled(false);
                approveButton.setEnabled(false);
                reqFrChangesButton.setEnabled(false);
                var tempVar = parseInt(slctdVersion) + 1;
                VersionTF.setValue(tempVar);
                if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'Submitter') {
                    submitSOPButton.setEnabled(false);
                    reqFrChangesButton.setEnabled(false);
                    approveButton.setEnabled(false);
                    reviseButton.setEnabled(false);
                    viewDoc.setEnabled(true);
                    apprvePrintButton.setEnabled(false);
                    reqPrintButton.setEnabled(true);
                } else if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'Reviewer') {
                    submitSOPButton.setEnabled(false);
                    reqFrChangesButton.setEnabled(false);
                    approveButton.setEnabled(false);
                    reviseButton.setEnabled(false);
                    viewDoc.setEnabled(true);
                    apprvePrintButton.setEnabled(false);
                    reviewedButton.setEnabled(false);
                    reqPrintButton.setEnabled(true);
                } else if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'Approver') {
                    submitSOPButton.setEnabled(false);
                    reqFrChangesButton.setEnabled(false);
                    approveButton.setEnabled(false);
                    if (sopState != null && sopState != '' && sopState != undefined && sopState == 'Obsolete') {
                        reviseButton.setEnabled(false);
                    } else {
                        reviseButton.setEnabled(true);
                    }
                    viewDoc.setEnabled(true);
                    apprvePrintButton.setEnabled(false);
                    reqPrintButton.setEnabled(true);
                } else if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'PrintApprover') {
                    submitSOPButton.setEnabled(false);
                    reqFrChangesButton.setEnabled(false);
                    approveButton.setEnabled(false);
                    reviseButton.setEnabled(false);
                    viewDoc.setEnabled(true);
                    reqPrintButton.setEnabled(false);
                    reqPrintButton.setEnabled(false);
                    reqPrintButton.setEnabled(false);
                }
            } else if (slctdStatus != null && slctdStatus != '' && slctdStatus != undefined && (slctdStatus == 'Request For Change' || slctdStatus == 'Waiting For Review')) {
                if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'Approver') {
                    approveButton.setEnabled(false);
                } else if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'Reviewer') {
                    reviewedButton.setEnabled(true);
                }
            } else if (slctdStatus != null && slctdStatus != '' && slctdStatus != undefined && slctdStatus == 'Waiting For Approval') {
                if (loggedUserRole != null && loggedUserRole != '' && loggedUserRole != undefined && loggedUserRole == 'Reviewer') {
                    reviewedButton.setEnabled(false);
                }
            } else {
                VersionTF.setValue(slctdVersion);
                reviseButton.setEnabled(false);
            }
            getAttachHistory(slctdId);
            getAttachDownloadHistory(slctdId);
            getReferenceDocHistory(slctdId);
            getPrintRequestManagement(slctdId);
            SOPNameTF.setValue(slctdSOPName);
            cmtText.setValue(slctdSOPComments);
            var formatDate = new Date(slctdExpirationDate);
            var dd = new Date(formatDate).getDate();
            var mm = new Date(formatDate).getMonth();
            var y = new Date(formatDate).getFullYear();
            var formtddDate = monthNames[mm] + ' ' + dd + ', ' + y;
            ExpirationDateTF.setValue(formtddDate);
            var date1_ms = new Date(formtddDate).getTime();
            var date2_ms = new Date().getTime()
            var tempVar = date1_ms - date2_ms;
            if (tempVar > 0) {
                var difference_ms = Math.abs(date1_ms - date2_ms)
                var daysDef = Math.round(difference_ms / ONE_DAY);
                ExpirationinDaysTF.setValue(parseInt(daysDef) + 1);
            } else {
                ExpirationinDaysTF.setValue('Expired');
            }
            // date format setting - end
            ParentSOPNameTF.setValue(slctdParentSOPName);
        });
        SOPPrintMangemetTable.attachRowSelect(function(event) {
            console.log("loggedUserRole issssss" + loggedUserRole);
            var selectedRowIndex = event.getParameter("rowContext");
            var data = SOPPrintMangemetTable.getModel();
            var status = data.getProperty("Status", selectedRowIndex);
            var Printstatus = data.getProperty("PrintStatus", selectedRowIndex);
            slctdPrintRecId = data.getProperty("PrintReqD", selectedRowIndex);
            console.log("slctdPrintRecId issssss" + slctdPrintRecId);
            requestid = data.getProperty("PrintReqD", selectedRowIndex);
            console.log("requestid issssss" + requestid);
            var sopid = data.getProperty("SOPAttachmentsID", selectedRowIndex);
            console.log("sopid issssss" + sopid);
            var sopname = data.getProperty("SOPName", selectedRowIndex);
            console.log("sopname issssss" + sopname);
            var oJSONEntityData = {};
            createJSONData = {};
            oJSONEntityData.RequestId = requestid;
            oJSONEntityData.SOPId = sopid;
            oJSONEntityData.SOPName = sopname;
            createJSONData.JSONEntityData = oJSONEntityData;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/VerifySOPApprovalstatus.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createJSONData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(response) {
                    console.log("Result==>", response);
                    console.log("length isssssssss" + response.length);
                    count = response.length;
                    console.log("count issssss" + count);
                    if (count >= 1) {
                        apprvePrintButton.setEnabled(false);
                    } else {
                        if (loggedUserRole == "Submitter" || loggedUserRole == "Reviewer" || loggedUserRole == "Approver" || loggedUserRole == "Administrator") {
                            console.log("in submitter");
                            if (status == 'Approve Print' && Printstatus != 'Print Done') {
                                documentPrintButton.setEnabled(true);
                            }
                        } else if (loggedUserRole == "PrintApprover") {
                            console.log("in Printapprover");
                            if (status == 'Approve Print' && Printstatus != 'Print Done') {
                                approvedBy = '';
                                approvedDate = '';
                                approvedBy = data.getProperty("ApprovedBy", selectedRowIndex);
                                approvedDate = data.getProperty("ApprovedDate", selectedRowIndex);
                                apprvePrintButton.setEnabled(false);
                                reqPrintButton.setEnabled(false);
                            } else if (status == 'Request For Print') {
                                reqPrintButton.setEnabled(false);
                                apprvePrintButton.setEnabled(true);
                            } else {
                                documentPrintButton.setEnabled(false);
                                apprvePrintButton.setEnabled(false);
                            }
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) sap.m.MessageToast.show(JSON.stringify(response.responseText));
                    else sap.m.MessageToast.show("Invalid Service Name");
                },
            });
        });
        // All variables declaration -- end
        // All functions declaration -- Begin
        function resetAllFields() {
            solID = '';
            slctdFileName = null;
            slctdFileType = null;
            slctdId = null;
            slctdStatus = null;
            slctdSOPComments = null;
            slctdSOPName = null;
            attachTable.destroyColumns();
            attachTable.clearSelection();
            attachmentsHistoryTable.destroyColumns();
            attachmentsHistoryTable.clearSelection();
            attachmentsDownloadHistoryTable.destroyColumns();
            attachmentsDownloadHistoryTable.clearSelection();
        }

        function resetGlobalVars() {
            solID = '';
            slctdFileName = null;
            slctdFileType = null;
            slctdId = null;
            slctdStatus = null;
            slctdSOPComments = null;
            slctdSOPName = null;
            SOPNameTF.setValue('');
            cmtText.setValue('');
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
        }

        function setDialogComponents(slctdFileNameVar, slctdIdVar, slctedFlTypeVar) {
            fileDialog.removeAllContent();
            fileLayout.removeAllRows();
            fileDialog.removeContent(fileLayout);
            fileLayout.createRow("File Name: " + slctdFileNameVar);
            type = slctedFlTypeVar;
            var fileService = "/"+schemaPackName+"/xsds/shopfloor/SOPDownloadFileService.xsjs?Entity=" + "SOP" + "&slctdIdVar=" + slctdIdVar + "&ReloadCount=" + ReloadCount+"&schemaName="+schemaPackName+"&cdsName="+cdsName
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
                fileDialog.open();
            } else if (type == "video/mp4") {
                fileLayout.removeAllRows();
                videoHtml = new sap.ui.core.HTML();
                videoHtml.setContent('<video width="880px" height="440px" controls><source src="' + fileService + '" type="video/mp4"></video>');
                var html = new sap.ui.core.HTML();
                html.setContent('<a href="' + fileService + '" download="' + slctdFileNameVar.getText() + '">Download</a>');
                fileLayout.createRow("File Name: " + slctdFileNameVar.getText(), html);
                imageCell.removeAllContent();
                imageCell.setColSpan(2);
                imageCell.addContent(videoHtml);
                fileLayout.createRow(imageCell);
                fileDialog.addContent(fileLayout);
                fileDialog.open();
            } else if (type != null && type != "") {
                fileLayout.removeAllRows();
                var html = new sap.ui.core.HTML();
                html.setContent("<a href=" + fileService + " download='" + slctdFileNameVar.toString() + "'>Download Files</a>");
                fileDialog.setWidth("300px");
                fileDialog.setHeight("200px");
                fileLayout.createRow(html);
                fileDialog.addContent(fileLayout);
                fileDialog.open();
            }
        }

        function attachHistory() {
            var rowsdataarray = [];
            var currentdate = new Date();
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            var oneDay = 24 * 60 * 60 * 1000;
            var MINS_PER_DAY = 24 * 60;
            var MINS_PER_HOUR = 60;
            var MINS_PER_YEAR = 24 * 365 * 60;
            var MINS_PER_MONTH = 24 * 30 * 60;
            var MINS_PER_WEEK = 24 * 7 * 60;
            var calculateageround = '0';
            var viewData = {};
            viewData.TimeZone = [{ ColumnName: "CreatedDate" }, { ColumnName: "ReviewedDate" }, { ColumnName: "ApprovedDate" }, { ColumnName: "ExpirationDate" }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.EntityName = "SOP";
            viewData.OrderBy = [{
                ColumnName: "SOPAttachmentsID",
                Desc: true
            }];
            viewData.Projection = {
                SOPAttachmentsID: true,
                SOPName: true,
                FileName: true,
                FileType: true,
                Status: true,
                CreatedDate: true,
                UserID: true,
                Comments: true,
                ParentSOPName: true,
                ExpirationDate: true,
                CreatedBy: true,
                ReviewedBy: true,
                ReviewedDate: true,
                ApprovedBy: true,
                ApprovedDate: true,
                Version: true,
                State: true,
                PrintRequest: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                success: function(attachData) {
                    if (attachData != null) {
                        if (attachData.length > 0) {
                            for (var rows = 0; rows < attachData.length; rows++) {
                                var rowsdata = {};
                                rowsdata.SOPAttachmentsID = attachData[rows].SOPAttachmentsID;
                                rowsdata.SOPName = attachData[rows].SOPName;
                                rowsdata.FileName = attachData[rows].FileName;
                                rowsdata.FileType = attachData[rows].FileType;
                                rowsdata.Status = attachData[rows].Status;
                                rowsdata.CreatedDate = attachData[rows].CreatedDate;
                                rowsdata.UserID = attachData[rows].UserID;
                                rowsdata.Comments = attachData[rows].Comments;
                                rowsdata.ParentSOPName = attachData[rows].ParentSOPName;
                                rowsdata.ExpirationDate = attachData[rows].ExpirationDate;
                                rowsdata.CreatedBy = attachData[rows].CreatedBy;
                                rowsdata.ReviewedBy = attachData[rows].ReviewedBy;
                                rowsdata.ReviewedDate = attachData[rows].ReviewedDate;
                                rowsdata.ApprovedBy = attachData[rows].ApprovedBy;
                                rowsdata.ApprovedDate = attachData[rows].ApprovedDate;
                                rowsdata.Version = attachData[rows].Version;
                                var Status = attachData[rows].Status;
                                var State = attachData[rows].State;
                                if (State != null && State != null && State == 'Obsolete' && Status == 'Approved') {
                                    rowsdata.State = 'Obsolete';
                                } else {
                                    if (Status == "Approved") {
                                        rowsdata.State = 'Active';
                                    } else if (Status == 'Waiting For Approval' || Status == 'Request For Change' || Status == 'Waiting For Review') {
                                        rowsdata.State = 'In Progess';
                                    } else {
                                        rowsdata.State = 'Obsolete';
                                    }
                                }
                                if (Status != "Approved") {
                                    var opentime = new Date(attachData[rows].CreatedDate);
                                    var opentimems = opentime.getTime();
                                    var Ageofdefectsms = currentdate.getTime();
                                    var calculateagems = Ageofdefectsms - opentimems;
                                    console.log('MilliSecsdiff:', calculateagems);
                                    var calculateage = (calculateagems / 1000) / 60;
                                    calculateageround = Math.round(calculateage);
                                    if (calculateageround == "NaN") calculateageround = '0'
                                } else {
                                    var opentime = new Date(attachData[rows].CreatedDate);
                                    var Closetime = new Date(attachData[rows].ApprovedDate);
                                    var oneDay = 24 * 60 * 60 * 1000;
                                    var opentimems = opentime.getTime();
                                    var closetimems = Closetime.getTime();
                                    var calculateagems = closetimems - opentimems;
                                    var calculateage = (calculateagems / 1000) / 60;
                                    calculateageround = Math.round(calculateage);
                                    if (calculateageround == "NaN") calculateageround = '0'
                                }
                                var minutes = calculateageround;
                                days = Math.floor(minutes / MINS_PER_DAY)
                                minutes = minutes - (days * MINS_PER_DAY)
                                hr = Math.floor(minutes / MINS_PER_HOUR);
                                minutes = minutes - (hr * MINS_PER_HOUR)
                                var DatehrMin = days + ":" + hr + ":" + minutes;
                                rowsdata.SOPAge = DatehrMin;
                                rowsdataarray[rowsdataarray.length] = rowsdata
                            }
                            conModel.setData({ rows: rowsdataarray, attachemntsCols: attachemntsCols });
                            attachTable.setModel(conModel);
                            attachTable.bindAggregation("columns", "/attachemntsCols/cols1", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                var bindwidth = oContext.getProperty("width");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    width: bindwidth,
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            attachTable.bindRows("/rows");
                            return attachTable;
                        }
                    } else {
                        ServerResponse.setText("Attachments Not Available.");
                    }
                },
                error: function(response) {
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function expiryEmail() {
            var rowsdataarray = [];
            var currentdate = new Date();
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            var oneDay = 24 * 60 * 60 * 1000;
            var MINS_PER_DAY = 24 * 60;
            var MINS_PER_HOUR = 60;
            var MINS_PER_YEAR = 24 * 365 * 60;
            var MINS_PER_MONTH = 24 * 30 * 60;
            var MINS_PER_WEEK = 24 * 7 * 60;
            var calculateageround = '0';
            var viewData = {};
            viewData.EntityName = "SOP";
            viewData.OrderBy = [{
                ColumnName: "SOPAttachmentsID",
                Desc: true
            }];
            viewData.Projection = {
                SOPAttachmentsID: true,
                SOPName: true,
                FileName: true,
                FileType: true,
                Status: true,
                CreatedDate: true,
                UserID: true,
                Comments: true,
                ParentSOPName: true,
                ExpirationDate: true,
                CreatedBy: true,
                ReviewedBy: true,
                ReviewedDate: true,
                ApprovedBy: true,
                ApprovedDate: true,
                Version: true,
                State: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                success: function(attachData) {
                    if (attachData != null) {
                        if (attachData.length > 0) {
                            for (var rows = 0; rows < attachData.length; rows++) {
                                if (attachData[rows].ExpirationDate != null && attachData[rows].ExpirationDate != '' && attachData[rows].ExpirationDate != undefined) {
                                    var formatDate = new Date(attachData[rows].ExpirationDate);
                                    var dd = new Date(formatDate).getDate();
                                    var mm = new Date(formatDate).getMonth();
                                    var y = new Date(formatDate).getFullYear();
                                    var formtddDate = monthNames[mm] + ' ' + dd + ', ' + y;
                                    var date1_ms = new Date(formtddDate).getTime();
                                    var date2_ms = new Date().getTime()
                                    var tempVar = date1_ms - date2_ms;
                                    if (tempVar > 0) {
                                        var difference_ms = Math.abs(date1_ms - date2_ms)
                                        var daysDef = Math.round(difference_ms / ONE_DAY);
                                        if (daysDef < 12) {
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                error: function(response) {
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function getRoles() {
            loggedUserRole = '';
            var viewData = {};
            viewData.EntityName = "ConfigurationValues";
            viewData.Condition = [{ ColumnName: "ConfigurationAttribute.EntityType", Value: 'ApplicationUser' }, { ColumnName: "ConfigurationAttribute.AttributeName", Value: 'Roles' }, { ColumnName: "EntityName", Value: sessionUserId }, ];
            viewData.Projection = { EntityName: true, AttributeValues: true };
            viewData.OrderBy = [{ ColumnName: "EntityName", Desc: false }, { ColumnName: "AttributeValues", Desc: false }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/configuration/SelectDistinctByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                success: function(data) {
                    if (data.length > 0) {
                        if (sessionUserId != null && sessionUserId != '' && sessionUserId == 'admin') {
                            submitSOPButton.setEnabled(true);
                            approveButton.setEnabled(true);
                            reqFrChangesButton.setEnabled(true);
                        } else {
                            submitSOPButton.setEnabled(false);
                            approveButton.setEnabled(false);
                            reqFrChangesButton.setEnabled(false);
                        }
                        var tempRole = data[0].AttributeValues.split(';');
                        for (var i = 0; i < tempRole.length; i++) {
                            if (i == 0) {
                                loggedUserRole = tempRole[i];
                            }
                            if (tempRole[i] == 'Submitter') {
                                submitSOPButton.setEnabled(true);
                                reqFrChangesButton.setEnabled(false);
                                reviewedButton.setEnabled(false);
                                approveButton.setEnabled(false);
                                reviseButton.setEnabled(false);
                                viewDoc.setEnabled(false);
                                reqPrintButton.setEnabled(false);
                                apprvePrintButton.setEnabled(false);
                            } else if (tempRole[i] == 'Approver') {
                                submitSOPButton.setEnabled(false);
                                reqFrChangesButton.setEnabled(false);
                                reviewedButton.setEnabled(false);
                                approveButton.setEnabled(true);
                                reviseButton.setEnabled(false);
                                viewDoc.setEnabled(false);
                                reqPrintButton.setEnabled(false);
                                apprvePrintButton.setEnabled(false);
                            } else if (tempRole[i] == 'Reviewer') {
                                reqFrChangesButton.setEnabled(true);
                                reviewedButton.setEnabled(true);
                                viewDoc.setEnabled(true);
                                submitSOPButton.setEnabled(false);
                                approveButton.setEnabled(false);
                                reviseButton.setEnabled(false);
                                reqPrintButton.setEnabled(false);
                                apprvePrintButton.setEnabled(false);
                            } else if (tempRole[i] == 'PrintApprover') {
                                reqFrChangesButton.setEnabled(false);
                                reviewedButton.setEnabled(false);
                                viewDoc.setEnabled(true);
                                submitSOPButton.setEnabled(false);
                                approveButton.setEnabled(false);
                                reviseButton.setEnabled(false);
                                reqPrintButton.setEnabled(false);
                                apprvePrintButton.setEnabled(false);
                            };
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function getApplicationUserEmail() {
            var viewData = {};
            viewData.EntityName = "ApplicationUser";
            viewData.Condition = [{ ColumnName: "UserId", Value: 'Submitter', ConType: "or" }, { ColumnName: "UserId", Value: 'Approver', ConType: "or" }, { ColumnName: "UserId", Value: 'Reviewer', ConType: "or" }];
            viewData.Projection = { EmailId: true };
            reasonCodeModel = new sap.ui.model.json.JSONModel();
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(data) {
                    for (var indexUserId = 0; indexUserId < data.length; indexUserId++) {
                        if (indexUserId == 0) {
                            recipientsList = data[indexUserId].EmailId;
                        } else {
                            recipientsList = recipientsList + "," + data[indexUserId].EmailId
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function getAttachHistory(selectdId) {
            var viewData = {};
            viewData.EntityName = "SOPHistory";
            viewData.Condition = [{ ColumnName: "SOPID", Value: selectdId }];
            viewData.OrderBy = [{
                ColumnName: "SOPHistoryID",
                Desc: true
            }];
            viewData.Projection = { SOPID: true, FileName: true, FileType: true, Status: true, Comments: true, ModifiedDate: true, UserID: true };
            viewData.TimeZone = [{
                ColumnName: "ModifiedDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                success: function(attachData) {
                    if (attachData != null) {
                        attchArr = null;
                        attchArr = attachData;
                        var conModel = new sap.ui.model.json.JSONModel();
                        conModel.setData({ rows: attachData, attachemntsHistoryCols: attachemntsHistoryCols });
                        attachmentsHistoryTable.setModel(conModel);
                        attachmentsHistoryTable.bindAggregation("columns", "/attachemntsHistoryCols/cols1", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        attachmentsHistoryTable.bindRows("/rows");
                        return attachmentsHistoryTable;
                    } else {
                        ServerResponse.setText("Attachments Not Available.");
                    }
                },
                error: function(response) {
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function getAttachDownloadHistory(selectdId) {
            var viewData = {};
            viewData.EntityName = "SOPDownloadHistory";
            viewData.Condition = [{ ColumnName: "SOPID", Value: selectdId }];
            viewData.OrderBy = [{
                ColumnName: "SOPID",
                Desc: true
            }];
            viewData.Projection = { SOPID: true, FileName: true, FileType: true, DownloadedDate: true, DownloadedBy: true };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                success: function(attachData) {
                    if (attachData != null) {
                        attchArr = null;
                        attchArr = attachData;
                        var conModel = new sap.ui.model.json.JSONModel();
                        conModel.setData({ rows: attachData, attachemntsDownloadHistoryCols: attachemntsDownloadHistoryCols });
                        attachmentsDownloadHistoryTable.setModel(conModel);
                        attachmentsDownloadHistoryTable.bindAggregation("columns", "/attachemntsDownloadHistoryCols/cols1", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        attachmentsDownloadHistoryTable.bindRows("/rows");
                        return attachmentsDownloadHistoryTable;
                    } else {
                        ServerResponse.setText("Attachments Not Available.");
                    }
                },
                error: function(response) {
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function getReferenceDocHistory(selectdId) {
            var viewData = {};
            viewData.EntityName = "SOPParentAttachments";
            viewData.Condition = [{ ColumnName: "SOPAttachmentsID", Value: selectdId }];
            viewData.OrderBy = [{
                ColumnName: "SOPAttachmentsID",
                Desc: true
            }];
            viewData.Projection = { SOPAttachmentsID: true, SOPName: true, SOPParentName: true, FileName: true, FileType: true, UserID: true };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                success: function(attachData) {
                    if (attachData != null) {
                        attchArr = null;
                        attchArr = attachData;
                        var conModel = new sap.ui.model.json.JSONModel();
                        conModel.setData({ rows: attachData, ReferencingDocumentsTableCols: ReferencingDocumentsTableCols });
                        ReferencingDocumentsTable.setModel(conModel);
                        ReferencingDocumentsTable.bindAggregation("columns", "/ReferencingDocumentsTableCols/cols1", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        ReferencingDocumentsTable.bindRows("/rows");
                        return ReferencingDocumentsTable;
                    } else {
                        ServerResponse.setText("Attachments Not Available.");
                    }
                },
                error: function(response) {
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function getPrintRequestManagement(selectdId) {
            var viewData = {};
            viewData.EntityName = "SOPPrintRequest";
            viewData.Condition = [{ ColumnName: "SOPAttachmentsID", Value: selectdId }];
            viewData.OrderBy = [{
                ColumnName: "SOPAttachmentsID",
                Desc: true
            }];
            viewData.Projection = { PrintReqD: true, SOPAttachmentsID: true, SOPName: true, RequestedBy: true, RequestedDate: true, ReviewedBy: true, ApprovedBy: true, ApprovedDate: true, DeniedBy: true, DeniedDate: true, Comments: true, Status: true, PrintStatus: true };
            viewData.TimeZone = [{
                ColumnName: "RequestedDate"
            }, {
                ColumnName: "ApprovedDate"
            }, {
                ColumnName: "DeniedDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                success: function(attachData) {
                    if (attachData != null) {
                        attchArr = null;
                        attchArr = attachData;
                        var conModel = new sap.ui.model.json.JSONModel();
                        conModel.setData({ rows: attachData, SOPPrintMangemetTableCols: SOPPrintMangemetTableCols });
                        SOPPrintMangemetTable.setModel(conModel);
                        SOPPrintMangemetTable.bindAggregation("columns", "/SOPPrintMangemetTableCols/cols1", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        SOPPrintMangemetTable.bindRows("/rows");
                        return SOPPrintMangemetTable;
                    } else {
                        ServerResponse.setText("Attachments Not Available.");
                    }
                },
                error: function(response) {
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function updateSOP(slctdFlNam, slctdFlTp, sltdId, buttonClicked, cmtTxt, sopname, slctdPrntRecId) {
            var viewData = {};
            viewData.FileName = slctdFlNam;
            viewData.FileType = slctdFlTp;
            viewData.SOPName = sopname;
            viewData.SOPAttachmentsID = sltdId;
            viewData.PrntReqID = slctdPrntRecId;
            if (buttonClicked != null && buttonClicked != '' && buttonClicked != undefined && (buttonClicked == 'Request For Print' || buttonClicked == 'Approve Print' || buttonClicked == 'Deny Print' || buttonClicked == 'Print Done')) {
                viewData.PrintRequest = buttonClicked;
                viewData.Status = '';
            } else {
                viewData.PrintRequest = '';
                viewData.Status = buttonClicked;
            }
            viewData.Comments = cmtTxt;
            viewData.UserID = sessionUserId;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SOPUpdate.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                }
            });
        }

        function updateSOPApprovalStatus() {
            console.log("slctdPrntRecId issssssssss" + requestid);
            var viewData = {};
            viewData.PrntReqID = requestid;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SOPApprovalStatusUpdate.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("Updated SOPApprovalStatus successfully");
                }
            });
        }

        function updateReviewStatus() {
            console.log("slctdId issssssssss" + slctdId);
            var viewData = {};
            viewData.SOPAttachmentsID = slctdId;
            viewData.sessionUserId = sessionUserId;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SOPReviewedStatusUpdate.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("Updated SOPReviewedStatus successfully");
                }
            });
        }

        function validateFeilds() {
            if (SOPNameTF.getValue() == undefined || SOPNameTF.getValue() == '' || SOPNameTF.getValue() == null) {
                mbox("WARNING", "SOP Name", "SOP Name Should Not be Empty.");
                oFileUploader3.setValue('');
                return false;
            } else if (ExpirationDateTF.getValue() == undefined || ExpirationDateTF.getValue() == '' || ExpirationDateTF.getValue() == null) {
                mbox("WARNING", "Expiration Date", "Expiration Date Should Not be Empty.");
                oFileUploader3.setValue('');
                return false;
            } else if (ExpirationDateTF.getValue() == "undefined NaN, NaN") {
                mbox("WARNING", "Expiration Date", "Expiration Date Must Be a Valid Date.");
                oFileUploader3.setValue('');
                return false;
            } else if (cmtText.getValue() == undefined || cmtText.getValue() == '' || cmtText.getValue() == null) {
                mbox("WARNING", "SOP Comments", "Comments Should Not be Empty.");
                oFileUploader3.setValue('');
                return false;
            } else if (oFileUploader.getValue() == undefined || oFileUploader.getValue() == '' || oFileUploader.getValue() == null) {
                mbox("WARNING", "Attachments", "Attachments Should Not be Empty.");
                return false;
            } else {
                return true;
            }
        }

        function sendEmail(status, SOPNameTF) {
            var actionTaken = '';
            var SOPName = SOPNameTF;
            if (status != null && status != '' && status == 'Submit') {
                actionTaken = 'Submitted';
            } else if (status != null && status != '' && status == 'Approve') {
                actionTaken = 'Approved';
            } else if (status != null && status != '' && status == 'RequestForChange') {
                actionTaken = 'Requested For Changes';
            } else if (status != null && status != '' && status == 'Download') {
                actionTaken = 'Download';
            } else if (status != null && status != '' && status == 'Expiry') {
                actionTaken = ' ' + SOPName + ' is ready expire.';
            }
            if (recipientsList != null && recipientsList != '') {
                var toAddressList = recipientsList;
            } else {
                var toAddressList = 'kishore@atachisystems.com,sundeep@atachisystems.com';
            }
            var subject = "SOP Name: " + SOPName + " has " + actionTaken;
            var body = "Please Check SOP. SOP has '" + actionTaken + "'. \n Thank You.";
            if (toAddressList != null && toAddressList.length > 0) {
                var data = {};
                data.toAddressList = toAddressList;
                data.subject = subject;
                data.body = body;
                callNGIMES(data);
            }
        }

        function addESignatureContents() {
            eSignDialogLayout.removeAllRows();
            eSignUserTF.setValue("");
            eSignPasswordTF.setValue("");
            eSignResponseTV.setText("");
            eSignDialog.setTitle("Electronic Signature Required");
            eSignDialogLayout.createRow(eSignUserLabel, eSignUserTF);
            eSignDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
            eSignDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton);
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            eSignDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
            eSignDialog.addContent(eSignDialogLayout);
            eSignDialog.open();
        }

        function reviseESignatureContents() {
            eSignDialogLayout.removeAllRows();
            eSignUserTF.setValue("");
            eSignPasswordTF.setValue("");
            eSignResponseTV.setText("");
            eSignDialog.setTitle("Electronic Signature Required");
            eSignDialogLayout.createRow(eSignUserLabel, eSignUserTF);
            eSignDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
            eSignDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton1);
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            eSignDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
            eSignDialog.addContent(eSignDialogLayout);
            eSignDialog.open();
        }

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        var AttachmentLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '820px',
            columns: 6,
            widths: ['100px', '190px', '120px', '260px', '120px', '280px']
        });
        var buttonLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1000px',
            columns: 9,
            widths: ['100px', '150px', '100px', '120px', '100px', '120px', '150px', '80px', '150px']
        });
        AttachmentLayout.createRow(SOPNameL, SOPNameTF, ParentSOPNameLabel, ParentSOPNameTF);
        AttachmentLayout.createRow(ExpirationDateLabel, ExpirationDateTF, attachemntsL1, oFileUploader1);
        AttachmentLayout.createRow(ExpirationinDaysLabel, ExpirationinDaysTF, attachemntsL2, oFileUploader2);
        AttachmentLayout.createRow(VersionLabel, VersionTF, attachemntsL3, oFileUploader3);
        AttachmentLayout.createRow(cmtTextL, cmtText, attachemntsL, oFileUploader);
        AttachmentLayout.createRow(submitSOPButton, reqFrChangesButton, viewDoc, reviewedButton, approveButton, reviseButton, reqPrintButton, documentPrintButton, apprvePrintButton);
        AttachmentCell.addContent(AttachmentLayout);
        buttonLayout.createRow(submitSOPButton, reqFrChangesButton, reviewedButton, approveButton, reviseButton, viewDoc, reqPrintButton, documentPrintButton, apprvePrintButton);
        buttonCell.addContent(buttonLayout);
        Layout.createRow(AttachmentCell);
        Layout.createRow(buttonCell);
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
        Layout.createRow(ServerResponseCell);
        var attachCell = new sap.ui.commons.layout.MatrixLayoutCell();
        attachCell.setColSpan(6);
        attachCell.addContent(attachTable);
        var attachHistoryCell = new sap.ui.commons.layout.MatrixLayoutCell();
        attachHistoryCell.setColSpan(6);
        attachHistoryCell.addContent(attachmentsHistoryTable);
        var attachDownloadHistoryCell = new sap.ui.commons.layout.MatrixLayoutCell();
        attachDownloadHistoryCell.setColSpan(6);
        attachDownloadHistoryCell.addContent(attachmentsDownloadHistoryTable);
        var referenceHistoryCell = new sap.ui.commons.layout.MatrixLayoutCell();
        referenceHistoryCell.setColSpan(6);
        referenceHistoryCell.addContent(ReferencingDocumentsTable);
        var printMangemetCell = new sap.ui.commons.layout.MatrixLayoutCell();
        printMangemetCell.setColSpan(6);
        printMangemetCell.addContent(SOPPrintMangemetTable);
        Layout.createRow(attachCell);
        Layout.createRow(attachHistoryCell);
        Layout.createRow(referenceHistoryCell);
        Layout.createRow(printMangemetCell);
        return Layout;
    }
});