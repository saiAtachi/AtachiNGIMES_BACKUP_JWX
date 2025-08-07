sap.ui.jsview("com.atachi.base.shopfloor.Timesheethistory", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Timesheethistory";
    },
    createContent: function(oController) {
        var sopTable = null;
        var TimesheetapprovalTable = null;
        var commentUnit = null;
        var recordstatus = null;
        var entryId = null;
        var TimesheetId = null;
        var cmtText = null;
        var commentsDialog = null;
        var commentsDialogLayout = null;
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
        var sopItemCols = null;
        var sopModel = null;
        loadProjects();
        ProjectLabel = new sap.ui.commons.Label({
            text: "Search User:",
            required: true,
            labelFor: "ProjectCombo1"
        });
        ProjectCombo1 = new sap.ui.commons.DropdownBox({
            tooltip: "Select Project",
            editable: true
        });
        TimeSheetsearchbutton = new sap.ui.commons.Button({
            text: "Search",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: loadGrid
        });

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

        function loadGrid() {
            sopTable.unbindAggregation();
            sopTable.clearSelection();
            var sopData = {};
            sopData.EntityName = "TimesheetHistory";
            sopData.Condition = [{
                ColumnName: "EmployeeName",
                Value: ProjectCombo1.getValue(),
            }];
            sopData.Projection = {
                TimesheetRecordId: true,
                ProjectName: true,
                TimesheetId: true,
                TaskName: true,
                BillableHours: true,
                NonBillableHours: true,
                Status: true,
                TimesheetDate: true,
                Comments: true,
                EmployeeName: true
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
        sopItemCols = {
            "cols": [{
                "ColumnName": "TimesheetRecordId",
                "BindingAttribute": "TimesheetRecordId",
                "width": "175px"
            }, {
                "ColumnName": "EmployeeName",
                "BindingAttribute": "EmployeeName",
                "width": "175px"
            }, {
                "ColumnName": "Project",
                "BindingAttribute": "ProjectName",
                "width": "175px"
            }, {
                "ColumnName": "Task",
                "BindingAttribute": "TaskName",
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
                "ColumnName": "Comments",
                "BindingAttribute": "Comments",
                "width": "175px"
            }, {
                "ColumnName": "TimesheetId",
                "BindingAttribute": "TimesheetId",
                "width": "175px"
            }]
        };
        sopTable = new sap.ui.table.DataTable({
            title: "Timesheet Details",
            visibleRowCount: 9,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        // TimesheetRecordId
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "TimesheetRecordId"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "TimesheetRecordId"),
            sortProperty: "TimesheetRecordId",
            filterProperty: "TimesheetRecordId"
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
                text: "Status"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Status"),
            sortProperty: "Status",
            filterProperty: "Status"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "TimesheetDate"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "TimesheetDate"),
            sortProperty: "TimesheetDate",
            filterProperty: "TimesheetDate"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Comments"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Comments"),
            sortProperty: "Comments",
            filterProperty: "Comments"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "TimesheetId"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "TimesheetId"),
            sortProperty: "TimesheetId",
            filterProperty: "TimesheetId"
        }));
        sopModel = new sap.ui.model.json.JSONModel();
        bomItemModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['160px', '160px', '200px', '200px', '200px']
        });
        var sopMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        bomItemModificationLayout.createRow(ProjectLabel, ProjectCombo1, TimeSheetsearchbutton);
        bomItemModificationLayout.createRow("");
        bomItemModificationLayout.createRow("");
        sopMLC.addContent(sopTable);
        sopMLC.setColSpan(5);
        bomItemModificationLayout.createRow(sopMLC);
        return bomItemModificationLayout;
    }
});