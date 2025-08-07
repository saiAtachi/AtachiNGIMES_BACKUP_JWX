sap.ui.jsview("com.atachi.base.shopfloor.timesheet2", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.timesheet2";
    },
    createContent: function(oController) {
        var sopTable = null;
        var commentUnit = null;
        var recordstatus = null;
        var entryId = null;
        var TimesheetId = null;
        var cmtText = null;
        var commentsDialog = null;
        var commentsDialogLayout = null;
        var timesheetproject = null;
        var getinvoice = null;
        var timesheet = null;
        var recordstatus = null;
        var TimesheetId1 = null;
        var Projectname = null;
        var ProjectCombo1 = null;
        var billable = null;
        var nonbillable = null;
        var sheetdate = null;
        var taskname = null;
        var timesheetrecordid = null;
        var status = null;
        var employeename = null;
        var TimeSheetapprovesearchbutton = null;
        var startdate = null;
        var enddate = null;
        var timesheetEmploy = null;
        var customername = null;
        var address1 = null;
        var address2 = null;
        var description = null;
        var totalhours = 0;
        commentsDialog = new sap.ui.commons.Dialog({
            modal: true
        });
        commentsDialog.setKeepInWindow(true);
        commentsDialog.setWidth("500px");
        commentsDialog.setHeight("250px");
        commentsDialog.setAutoClose(false);
        commentsDialog.setDefaultButton(buttonClose);
        // this function is use to close the dialogbox.
        // this variable is use to create layout for check list dialog
        commentsDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '450px',
            columns: 2,
            widths: ['150px', '160px']
        });
        commentsDialog.addContent(commentsDialogLayout);

        function closeDialog(oControlEvent) {
            console.log("DELETED");
            childLotDataItemLayout.removeAllRows();
            oControlEvent.getSource().getParent().close();
        }
        cmtText = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '450px'
        });
        // creating button for save comments.
        var saveCmt = new sap.ui.commons.Button({
            text: "Request For Changes",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function(oControlEvent) {
                if (cmtText.getValue().trim() != null && cmtText.getValue().trim() != "") {
                    requestforchangesTimesheet();
                    commentsDialog.close();
                } else {
                    commentResponse.setText("Please Enter Comments");
                }
            }
        });
        // creating buttons for close comment dialog box.
        var cancelCmt = new sap.ui.commons.Button({
            text: "Cancel Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                cmtText.setValue("");
                commentResponse.setText("");
            }
        });
        var commentResponse = new sap.ui.commons.TextView({
            tooltip: "Results"
        });
        ProjectLabel = new sap.ui.commons.Label({
            text: "Search User:",
            required: true,
            labelFor: "ProjectCombo1"
        });
        ProjectCombo1 = new sap.ui.commons.DropdownBox({
            tooltip: "Select User",
            editable: true
        });
        loadProjects();
        TimeSheetsearchbutton = new sap.ui.commons.Button({
            text: "Search",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: getwaitingforapproval
        });
        TimeSheetapprovesearchbutton = new sap.ui.commons.Button({
            text: "Search Approved",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: getapproved
        });
        var RequestButton = new sap.ui.commons.Button({
            text: "Request For Changes",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: comments
        });
        RequestButton.setEnabled(false);

        function getwaitingforapproval() {
            loadApproval("WAITING FOR APPROVAL");
        }

        function getapproved() {
            loadApproval("APPROVED");
        }
        var authorizeMaterialButton = new sap.ui.commons.Button({
            text: "Approve",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: authorizeMaterial
        });
        var cancelCmt = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                cmtText.setValue("");
                commentsDialog.close();
                commentResponse.setText("");
            }
        });

        function comments() {
            if (TimesheetId != null && TimesheetId != "") {
                console.log("aldfa;dfadfa");
                commentsDialogLayout.removeAllRows();
                commentsDialog.setTitle("Enter Your Comments");
                var addCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
                commentsDialogLayout.createRow(addCell.addContent(cmtText));
                commentsDialogLayout.createRow(" ");
                commentsDialogLayout.createRow(addCell.addContent(saveCmt));
                commentsDialogLayout.createRow(addCell.addContent(cancelCmt));
                commentsDialogLayout.createRow(addCell.addContent(commentResponse));
                commentsDialog.open();
            } else {
                mbox("INFO", "Select a Timesheet");
            }
        }

        function loadProjects() {
            var Projectget = {};
            Projectget.EntityName = "ApplicationUser";
            Projectget.Projection = {
                UserId: true
            };;
            Projectget.schemaName = schemaPackName;
            Projectget.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(Projectget),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data != "") {
                        if (data != null && data.length !== 1) {
                            for (var i = 0; i < data.length; i++) {
                                if (data[i].UserId != "") {
                                    ProjectCombo1.addItem(new sap.ui.core.ListItem({
                                        text: data[i].UserId
                                    }));
                                }
                            }
                        }
                    }
                }
            });
        }

        function loadGrid(timesheet) {
            recordstatus = "";
            sopTable.unbindAggregation();
            sopTable.clearSelection();
            var sopData = {};
            sopData.EntityName = "TimesheetDataRecord";
            sopData.Condition = [{
                ColumnName: "TimesheetId.TimesheetsId",
                Value: timesheet,
            }, {
                ColumnName: "Status",
                Value: status,
            }];
            sopData.Projection = {
                TimesheetRecordId: true,
                ProjectName: {
                    ProjectName: true
                },
                TimesheetId: {
                    TimesheetsId: true
                },
                TaskName: true,
                TaskDescription: true,
                BillableHours: true,
                NonBillableHours: true,
                Status: true,
                TimesheetDate: true,
                Comments: true,
                EmployeeName: {
                    UserId: true
                }
            };
            sopData.schemaName = schemaPackName;
            sopData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(sopData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(Data) {
                    TimesheetPrint = Data;
                    totalhours = 0;
                    if (Data != "" && Data != null && Data.length != 0) {
                        for (var i = 0; i < Data.length; i++) {
                            totalhours = totalhours + parseInt(Data[i].BillableHours);
                        }
                    }
                    sopModel.setData({
                        rows: Data,
                        sopItemCols: sopItemCols
                    });
                    console.log('Checking data ', Data);
                    sopTable.setModel(sopModel);
                    sopTable.bindAggregation("columns", "/sopItemCols/cols", function(sId, oContext) {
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
                    sopTable.bindRows("/rows");
                }
            });
        }

        function loadApproval(timesheetstatus) {
            recordstatus = "";
            TimesheetapprovalTable.unbindAggregation();
            TimesheetapprovalTable.clearSelection();
            sopTable.destroyColumns();
            var TimesheetapprovalTableData = {};
            TimesheetapprovalTableData.EntityName = "TimesheetData";
            TimesheetapprovalTableData.Condition = [{
                ColumnName: "EmployeeName.UserId",
                Value: ProjectCombo1.getValue()
            }, {
                ColumnName: "Status",
                Value: timesheetstatus
            }];
            TimesheetapprovalTableData.Projection = {
                TimesheetsId: true,
                ProjectName: {
                    ProjectName: true
                },
                WeekNumber: true,
                Status: true,
                EmployeeName: {
                    UserId: true
                },
                Comments: true,
                StartDate: true,
                EndDate: true,
            };
            console.log('kkkkkkkkkkk');
            TimesheetapprovalTableData.schemaName = schemaPackName;
            TimesheetapprovalTableData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(TimesheetapprovalTableData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(Data) {
                    TimesheetPrint = Data;
                    sop1Model.setData({
                        rows: Data,
                        sopItem1Cols: sopItem1Cols
                    });
                    console.log('Checking data---> ', Data);
                    TimesheetapprovalTable.setModel(sop1Model);
                    TimesheetapprovalTable.bindAggregation("columns", "/sopItem1Cols/cols", function(sId, oContext) {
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
                    TimesheetapprovalTable.bindRows("/rows");
                }
            });
        }

        function loadProjectdata(projectname) {
            var projectdata = {};
            projectdata.EntityName = "Project";
            projectdata.Condition = [{
                ColumnName: "ProjectName",
                Value: projectname
            }];
            projectdata.Projection = {
                CustomerName: true,
                Description: true,
            };
            projectdata.schemaName = schemaPackName;
            projectdata.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(projectdata),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(Data) {
                    if (Data != null && Data != "") {
                        customername = Data[0].CustomerName;
                        description = Data[0].Description;
                        if (customername != null && customername != "") {
                            loadcustomerdata(customername);
                        }
                    }
                }
            });
        }

        function loadcustomerdata(customername) {
            var customerdata = {};
            customerdata.EntityName = "Customer";
            customerdata.Condition = [{
                ColumnName: "CustomerName",
                Value: customername
            }, {
                ColumnName: "AddressType",
                Value: "Billing"
            }];
            customerdata.Projection = {
                AddressLine1: true,
                AddressLine2: true,
            };
            customerdata.schemaName = schemaPackName;
            customerdata.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(customerdata),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(Data) {
                    if (Data != null && Data != "") {
                        address1 = Data[0].AddressLine1;
                        address2 = Data[0].AddressLine2;
                    }
                }
            });
        }
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var eSignResponseTV = new sap.ui.commons.TextView();
        var eSigDialog = new sap.ui.commons.Dialog();
        eSigDialog.setKeepInWindow(true);
        eSigDialog.setWidth("500px");
        eSigDialog.setHeight("200px");
        eSigDialog.addButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        eSigDialog.setDefaultButton(buttonClose);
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
        var eSignButton = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Sign In"
        });
        // creating layout for dialog box.
        var rememberCheckBox = new sap.ui.commons.CheckBox({
            checked: false,
            text: "Remember Me"
        });
        // creating layout for dialog box.
        var eSigDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '470px',
            columns: 3,
            widths: ['150px', '160px', '160px']
        });
        eSigDialog.addContent(eSigDialogLayout);
        eSigDialogLayout.removeAllRows();
        eSignUserTF.setValue("");
        eSignPasswordTF.setValue("");
        eSignResponseTV.setText("");
        eSigDialog.setTitle("Electronic Signature Required");
        eSigDialogLayout.createRow(eSignUserLabel, eSignUserTF);
        eSigDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
        eSigDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton, rememberCheckBox);
        var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
        eSigDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));

        function authorizeMaterial() {
            if (!rememberCheckBox.getChecked()) {
                eSignUserTF.setValue("");
                eSignPasswordTF.setValue("");
            }
            eSignResponseTV.setText("");
            eSigDialog.open();
        }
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
                    eSignData.UserId = userid;
                    eSignData.Password = password;
                    eSignData.ESign = true;
                    eSignData.schemaName = schemaPackName;
                    eSignData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/login/loginService.xsjs",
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
                            console.log("Result==>", response);
                            console.log("Esign Respose: ", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                            if (typeof response === "undefined") {
                                eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                console.log("Soming went wrong...Check with Administrator");
                            } else {
                                if (response === "loginSuccess") {
                                    eSignResponseTV.setText("Esign Respose1: " + response);
                                    console.log("maniir", userid);
                                    var createJSONData = {};
                                    var data = {};
                                    if (recordstatus != "APPROVED") {
                                        approvetimesheetrecord();
                                    } else {
                                        ServerResponse.setText("LOGIN FAILED EntryID not Matching.");
                                    }
                                    eSigDialog.close();
                                } else {
                                    eSignResponseTV.setText("Esign Respose: " + response);
                                }
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                        },
                    });
                }
            }
        });
        oTextView = new sap.ui.commons.TextView({
            //text : 'This is a long text to see if the wrapping property works. If wrapping is set to false it should not wrap automatically. Only defined line breaks should be used. \nThis is a new line.',
            tooltip: 'This is a Tooltip',
            wrapping: false,
            width: '500px',
            semanticColor: sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        });
        sopItemCols = {
            "cols": [{
                "ColumnName": "TimesheetRecordId",
                "BindingAttribute": "TimesheetRecordId",
                "width": "175px"
            }, {
                "ColumnName": "EmployeeName",
                "BindingAttribute": "EmployeeName/UserId",
                "width": "175px"
            }, {
                "ColumnName": "Project",
                "BindingAttribute": "ProjectName/ProjectName",
                "width": "175px"
            }, {
                "ColumnName": "Task",
                "BindingAttribute": "TaskName",
                "width": "175px"
            }, {
                "ColumnName": "taskDescription",
                "BindingAttribute": "TaskDescription",
                "width": "175px"
            }, {
                "ColumnName": "Billable Hours",
                "BindingAttribute": "BillableHours",
                "width": "175px"
            }, {
                "ColumnName": "Non-Billable Hours",
                "BindingAttribute": "NonBillableHours",
                "width": "175px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "175px"
            }, {
                "ColumnName": "TimesheetDate",
                "BindingAttribute": "TimesheetDate",
                "width": "175px"
            }, {
                "ColumnName": "TimesheetId",
                "BindingAttribute": "TimesheetId/TimesheetsId",
                "width": "175px"
            }]
        };
        sopItem1Cols = {
            "cols": [{
                "ColumnName": "TimesheetsId ",
                "BindingAttribute": "TimesheetsId",
                "width": "175px"
            }, {
                "ColumnName": "Project",
                "BindingAttribute": "ProjectName/ProjectName",
                "width": "175px"
            }, {
                "ColumnName": "WeekNumber",
                "BindingAttribute": "WeekNumber",
                "width": "175px"
            }, {
                "ColumnName": "EmployeeName",
                "BindingAttribute": "EmployeeName/UserId",
                "width": "175px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "175px"
            }, {
                "ColumnName": "StartDate",
                "BindingAttribute": "StartDate",
                "width": "175px"
            }, {
                "ColumnName": "EndDate",
                "BindingAttribute": "EndDate",
                "width": "175px"
            }]
        };
        sopTable = new sap.ui.table.DataTable({
            title: "Timesheet Task Details",
            visibleRowCount: 9,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false,
        });
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "EntryId"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "EntryId"),
            sortProperty: "EntryId",
            filterProperty: "EntryId"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Project"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Project"),
            sortProperty: "Project",
            filterProperty: "Project"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Task"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Task"),
            sortProperty: "Task",
            filterProperty: "Task"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "taskDescription"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "TaskDescription"),
            sortProperty: "taskDescription",
            filterProperty: "taskDescription"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Billable Hours"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Billable Hours"),
            sortProperty: "Billable Hours",
            filterProperty: "Billable Hours"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Non-Billable Hours"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Non-Billable Hours"),
            sortProperty: "Non-Billable Hours",
            filterProperty: "Non-Billable Hours"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "EmployeeName"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "EmployeeName"),
            sortProperty: "EmployeeName",
            filterProperty: "EmployeeName"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Status"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Status"),
            sortProperty: "Status",
            filterProperty: "Status"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Date and Time"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Date and Time"),
            sortProperty: "Date and Time",
            filterProperty: "Date and Time"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "TimesheetId"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "TimesheetId"),
            sortProperty: "TimesheetId",
            filterProperty: "TimesheetId"
        }));
        sopTable.destroyColumns();
        sopModel = new sap.ui.model.json.JSONModel();
        var TimesheetapprovalTable = new sap.ui.table.DataTable({
            title: "TimeSheets",
            visibleRowCount: 8,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        TimesheetapprovalTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "TimesheetsId"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "TimesheetId"),
            sortProperty: "TimesheetsId",
            filterProperty: "TimesheetsId"
        }));
        TimesheetapprovalTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Project"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Project"),
            sortProperty: "Project",
            filterProperty: "Project"
        }));
        TimesheetapprovalTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "EmployeeName"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "EmployeeName"),
            sortProperty: "EmployeeName",
            filterProperty: "EmployeeName"
        }));
        TimesheetapprovalTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Status"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Status"),
            sortProperty: "Status",
            filterProperty: "Status"
        }));
        TimesheetapprovalTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "WeekNumber"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "WeekNumber"),
            sortProperty: "WeekNumber",
            filterProperty: "WeekNumber"
        }));
        TimesheetapprovalTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "StartDate"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "StartDate"),
            sortProperty: "StartDate",
            filterProperty: "StartDate"
        }));
        TimesheetapprovalTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "EndDate"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "EndDate"),
            sortProperty: "EndDate",
            filterProperty: "EndDate"
        }));
        sop1Model = new sap.ui.model.json.JSONModel();
        authorizeMaterialButton.setEnabled(false);
        var sopModel = new sap.ui.model.json.JSONModel();
        sopTable.attachRowSelect(function(event) {
            var rowIndex1 = event.getParameter("rowContext");
            recordstatus = sopModel.getProperty("Status", rowIndex1);
            TimesheetId1 = sopModel.getProperty("TimesheetId/TimesheetsId", rowIndex1);
            Projectname = sopModel.getProperty("ProjectName/ProjectName", rowIndex1);
            billable = sopModel.getProperty("BillableHours", rowIndex1);
            nonbillable = sopModel.getProperty("NonBillableHours", rowIndex1);
            sheetdate = sopModel.getProperty("TimesheetDate", rowIndex1);
            employeename = sopModel.getProperty("EmployeeName/UserId", rowIndex1);
            taskname = sopModel.getProperty("TaskName", rowIndex1);
            taskDescription = sopModel.getProperty("TaskDescription", rowIndex1);
            timesheetrecordid = sopModel.getProperty("TimesheetRecordId", rowIndex1);
            if (recordstatus == "WAITING FOR APPROVAL") {
                console.log("maniap", status);
                authorizeMaterialButton.setEnabled(true);
                RequestButton.setEnabled(true);
                //alert(entryId);
            } else {
                authorizeMaterialButton.setEnabled(false);
                RequestButton.setEnabled(false);
            }
        });
        TimesheetapprovalTable.attachRowSelect(function(event) {
            getinvoice.setEnabled(false);
            var rowIndex = event.getParameter("rowContext");
            status = sop1Model.getProperty("Status", rowIndex);
            TimesheetId = sop1Model.getProperty("TimesheetsId", rowIndex);
            timesheetEmploy = sop1Model.getProperty("EmployeeName/UserId", rowIndex);
            startdate = sop1Model.getProperty("StartDate", rowIndex);
            enddate = sop1Model.getProperty("EndDate", rowIndex);
            timesheetproject = sop1Model.getProperty("ProjectName/ProjectName", rowIndex);
            if (status == "APPROVED") {
                getinvoice.setEnabled(true);
            } else {
                getinvoice.setEnabled(false);
            }
            console.log(TimesheetId);
            loadGrid(TimesheetId);
        });

        function approvetimesheetrecord() {
            if (recordstatus != "" && recordstatus != null) {
                var createJSONData = {};
                var data = {};
                var oJSONEntityData3 = {
                    SubEntity: "Project",
                    Key: {
                        ProjectName: Projectname
                    }
                };
                var oJSONEntityData1 = {
                    SubEntity: "ApplicationUser",
                    Key: {
                        UserId: employeename
                    }
                };
                var oJSONEntityData5 = {
                    SubEntity: "TimesheetData",
                    Key: {
                        TimesheetsId: TimesheetId1
                    }
                };
                var oJSONEntityData = {};
                oJSONEntityData.TaskName = taskname;
                oJSONEntityData.TimesheetDate = sheetdate;
                oJSONEntityData.TimesheetId = oJSONEntityData5;
                oJSONEntityData.ProjectName = oJSONEntityData3;
                oJSONEntityData.EmployeeName = oJSONEntityData1;
                oJSONEntityData.BillableHours = billable;
                oJSONEntityData.NonBillableHours = nonbillable;
                oJSONEntityData.Status = "APPROVED";
                var oJSONEntity = {};
                oJSONEntity.TaskName = taskname;
                oJSONEntity.TimesheetDate = sheetdate;
                oJSONEntity.TimesheetRecordId = timesheetrecordid;
                oJSONEntity.EmployeeName = employeename;
                oJSONEntity.TimesheetId = TimesheetId1;
                oJSONEntity.ProjectName = Projectname;
                oJSONEntity.BillableHours = billable;;
                oJSONEntity.NonBillableHours = nonbillable;
                oJSONEntity.Status = "APPROVED";
                createJSONData.EntityName = "TimesheetDataRecord";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = oJSONEntityData;
                createJSONData.Id = TimesheetId1;
                createJSONData.JSONEntity = oJSONEntity;
                createJSONData.KeyData = {
                    TimesheetRecordId: timesheetrecordid
                };
                console.log('checkkkkkc');
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/AddOrUpdateTimeSheetDetails.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        loadGrid(TimesheetId);
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                mbox("INFO", "SELECT A TIMESHEET RECORD IN TIMESHEETS TABLE", "SELECT A TIMESHEET RECORD IN TIMESHEETS TABLE");
            }
        }

        function approveTimesheet() {
            var createJSONData = {};
            var oJSONEntityData = {};
            createJSONData.cmd = "SubmitTimesheet";
            oJSONEntityData.TimesheetsId = TimesheetId;
            oJSONEntityData.Status = "APPROVED";
            createJSONData.JSONEntityData = oJSONEntityData;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateTimeSheetService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createJSONData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    loadApproval();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function requestforchangesTimesheet() {
            if (recordstatus != "" && recordstatus != null) {
                var createJSONData = {};
                var data = {};
                var oJSONEntityData3 = {
                    SubEntity: "Project",
                    Key: {
                        ProjectName: Projectname
                    }
                };
                var oJSONEntityData1 = {
                    SubEntity: "ApplicationUser",
                    Key: {
                        UserId: employeename
                    }
                };
                var oJSONEntityData5 = {
                    SubEntity: "TimesheetData",
                    Key: {
                        TimesheetsId: TimesheetId1
                    }
                };
                var oJSONEntityData = {};
                oJSONEntityData.TaskName = taskname;
                oJSONEntityData.TimesheetDate = sheetdate;
                oJSONEntityData.EmployeeName = oJSONEntityData1;
                oJSONEntityData.TimesheetId = oJSONEntityData5;
                oJSONEntityData.ProjectName = oJSONEntityData3;
                oJSONEntityData.BillableHours = billable;
                oJSONEntityData.NonBillableHours = nonbillable;
                oJSONEntityData.Status = "REQUEST FOR CHANGES";
                oJSONEntityData.Comments = cmtText.getValue();
                var oJSONEntity = {};
                oJSONEntity.TaskName = taskname;
                oJSONEntity.TimesheetDate = sheetdate;
                oJSONEntity.TimesheetRecordId = timesheetrecordid;
                oJSONEntity.EmployeeName = employeename;
                oJSONEntity.TimesheetId = TimesheetId1;
                oJSONEntity.ProjectName = Projectname;
                oJSONEntity.BillableHours = billable;;
                oJSONEntity.NonBillableHours = nonbillable;
                oJSONEntity.Status = "REQUEST FOR CHANGES";
                oJSONEntity.Comments = cmtText.getValue();
                createJSONData.EntityName = "TimesheetDataRecord";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = oJSONEntityData;
                createJSONData.KeyData = {
                    TimesheetRecordId: timesheetrecordid
                };
                createJSONData.JSONEntity = oJSONEntity;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/AddOrUpdateTimeSheetDetails.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        loadGrid(TimesheetId);
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                mbox("INFO", "SELECT A TIMESHEET RECORD IN TIMESHEETS TABLE", "SELECT A TIMESHEET RECORD IN TIMESHEETS TABLE");
            }
        }
        getinvoice = new sap.ui.commons.Button({
            text: "Get Invoice",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: getInvoice
        });

        function getInvoice() {
            loadProjectdata(timesheetproject);
            var employeename = ProjectCombo1.getValue();
            var hours = totalhours;
            var number1 = "(403)-123-456";
            var number2 = "(403)-123-456";
            var email1 = "mekala@atachisystems.com";
            var email2 = "mekala@atachisystems.com";
            var projectname = timesheetproject;
            var duration = startdate + "-" + enddate;
            window.open("https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/invoice?hours=" + hours + "&Number=" + number1 + "&Numbers=" + number2 + "&Email=" + email1 + "&Email1=" + email2 + "&Customer=" + customername + "&address1=" + address1 + "&address2=" + address2 + "&Projectname=" + projectname + "&EmployeeName=" + employeename + "&Desc=" + description + "&Period=" + duration + "");
        }
        SearchaprojectLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['160px', '160px', '160px', '140px', '160px']
        });
        getinvoice.setEnabled(false);
        var sopMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        SearchaprojectLayout.createRow(ProjectLabel, ProjectCombo1, TimeSheetsearchbutton, TimeSheetapprovesearchbutton);
        SearchaprojectLayout.createRow("");
        SearchaprojectLayout.createRow(authorizeMaterialButton, RequestButton, getinvoice);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(10);
        serverResponseMLC.addContent(ServerResponse);
        SearchaprojectLayout.createRow(serverResponseMLC);
        sopMLC.addContent(TimesheetapprovalTable);
        sopMLC.addContent(sopTable);
        sopMLC.setColSpan(7);
        SearchaprojectLayout.createRow(sopMLC);
        return SearchaprojectLayout;
    }
});