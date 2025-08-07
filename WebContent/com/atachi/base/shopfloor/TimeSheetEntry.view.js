sap.ui.jsview("com.atachi.base.shopfloor.TimeSheetEntry", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.TimeSheetEntry";
    },
    createContent: function(oController) {
        var ProjectLabel = null;
        var timesheetid = 0;
        var ProjectCombo = null;
        var TimesheetprintWindow = null;
        var TimesheetPrint = null;
        var TimeSheetPrintButton = null;
        var CustomerName = null;
        var submitTimeSheetButton = null;
        var timesheetrecordid = 0;
        var timesheetSD = null;
        var timesheetED = null;
        var timesheetverify = false;
        var datepickerflag = false;
        var timesheetIdLabel = null;
        var customernameLabel = null;
        var projectnameLabel = null;
        var StartDateLabel = null;
        var CloseDateLabel = null;
        var imageCell = null;
        var TaskLabel = null;
        var TaskCombo = null;
        var TaskDescriptionLabel = null;
        var TaskDescriptionTA = null;
        var billableLabel = null;
        var billableTF = null;
        var nonbillableLabel = null;
        var nonbillableTF = null;
        var ServerResponse = null;
        var EntityId = 0;
        var createBomItemButton = null;
        var StartD = null;
        var EndD = null;
        var deleteBomItemButton = null;
        var bomItemNameCombo = null;
        var selectDatePicker = null;
        var dateLabel = null;
        var oTextView = null;
        var sopTable = null;
        var sopModel = null;
        var sopItemCols = null;
        var TimeSheetData = null;
        var maintenanceEndTimeLabel = null;
        var maintenanceEndTimeTF = null;
        var maintenanceEndTimeLabel1 = null;
        var maintenanceEndTimeTF1 = null;
        var timesheetflag = false;
        var ReloadCount = 0;
        var time = null;
        createBomItemComponents();
        setLayouts();
        loadProjects();
        jQuery.sap.require("sap.ui.core.format.DateFormat");
        var oDateFormat = sap.ui.core.format.DateFormat.getDateTimeInstance({
            pattern: "yyyyMMdd"
        });

        function GetFormattedDate(date123) {
            var todayTime = new Date(date123);
            var month = todayTime.getMonth() + 1;
            var day = todayTime.getDate();
            var year = todayTime.getFullYear();
            return month + "/" + day + "/" + year;
        }

        function loadProjects() {
            ProjectCombo.removeAllItems();
            var Projectget = {};
            Projectget.EntityName = "ConfigurationValues";
            Projectget.Condition = [{
                ColumnName: "ConfigurationAttribute.EntityType",
                Value: "ApplicationUser"
            }, {
                ColumnName: "ConfigurationAttribute.AttributeName",
                Value: "Project"
            }, {
                ColumnName: "EntityName",
                Value: sessionUserId
            }];
            Projectget.Projection = {
                AttributeValues: true
            };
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
                        console.log("data::::::" + data[0].AttributeValues);
                        var data1 = data[0].AttributeValues.split(';');
                        if (data1 != null && data1.length !== 1) {
                            for (var i = 0; i < data1.length; i++) {
                                if (data1[i] != "") {
                                    ProjectCombo.addItem(new sap.ui.core.ListItem({
                                        text: data1[i]
                                    }));
                                }
                            }
                            ProjectCombo.setValue(data1[0]);
                            ProjectCombo.fireChange();
                        }
                    } else {
                        mbox("ERROR", "Project Data Set Not Available", "There is not assined project for login user")
                    }
                }
            });
        }

        function verifytimesheet() {
            var sopData = {};
            sopData.EntityName = "TimesheetDataRecord";
            sopData.Condition = [{
                ColumnName: "EmployeeName.UserId",
                Value: sessionUserId,
            }, {
                ColumnName: "ProjectName.ProjectName",
                Value: ProjectCombo.getValue(),
            }, {
                ColumnName: "TaskName",
                Value: TaskCombo.getValue(),
            }, {
                ColumnName: "TimesheetDate",
                Value: selectDatePicker.getValue(),
            }];
            sopData.Projection = {
                ProjectName: {
                    ProjectName: true
                },
                BillableHours: true,
                NonBillableHours: true,
                Status: true,
                TimesheetDate: true,
                Comments: true,
                TaskName: true,
                TaskDescription: true,
                EmployeeName: {
                    UserId: true
                },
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
                beforeSend: function(validate) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(validate) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(validate) {
                    console.log('kkkkmmmmmm' + validate);
                    if (validate != "" && validate != undefined) {
                        console.log("timesheet flag is true");
                        timesheetflag = true;
                    } else {
                        console.log("timesheet flag is false");
                        timesheetflag = false;
                    }
                }
            });
        }
        //////////////////////////////////
        function loadGrid() {
            timesheetrecordid = 0;
            sopTable.unbindAggregation();
            sopTable.clearSelection();
            var sopData = {};
            sopData.EntityName = "TimesheetDataRecord";
            sopData.Condition = [{
                ColumnName: "ProjectName.ProjectName",
                Value: ProjectCombo.getValue(),
            }, {
                ColumnName: "EmployeeName.UserId",
                Value: sessionUserId,
            }]
            sopData.Projection = {
                TimesheetRecordId: true,
                TimesheetId: {
                    TimesheetsId: true
                },
                ProjectName: {
                    ProjectName: true
                },
                BillableHours: true,
                NonBillableHours: true,
                Status: true,
                TimesheetDate: true,
                fromTime: true,
                ToTime: true,
                Comments: true,
                TaskName: true,
                TaskDescription: true,
                EmployeeName: {
                    UserId: true
                },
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
        // this function is use to create components of bom item.
        function createBomItemComponents() {
            var data = {
                dataValue: new Date()
            };
            dateLabel = new sap.ui.commons.Label({
                text: "Activity Date:",
                required: true,
                labelFor: "selectDatePicker"
            });
            maintenanceEndTimeLabel = new sap.ui.commons.Label({
                text: "Time From:",
                required: true
            });
            maintenanceEndTimeTF = new sap.m.DateTimeInput({
                type: sap.m.DateTimeInputType.Time
            });
            maintenanceEndTimeLabel1 = new sap.ui.commons.Label({
                text: "Time To:",
                required: true
            });
            maintenanceEndTimeTF1 = new sap.m.DateTimeInput({
                type: sap.m.DateTimeInputType.Time
            });
            var oModel = new sap.ui.model.json.JSONModel();
            oModel.setData(data);
            sap.ui.getCore().setModel(oModel);
            jQuery.sap.require("sap.ui.core.format.DateFormat");
            Date.prototype.getWeek = function() {
                var onejan = new Date(this.getFullYear(), 0, 1);
                return Math.ceil((((this - onejan) / 86400000) + onejan.getDay() + 1) / 7);
            }
            selectDatePicker = new sap.ui.commons.DatePicker({
                width: "10em",
                value: {
                    path: "/dataValue",
                    readonly: "true",
                    type: new sap.ui.model.type.Date({
                        pattern: "MM/dd/yyyy"
                    })
                }
            }).setTooltip("Select Date");
            selectDatePicker.attachChange(function(oEvent) {
                var uday = selectDatePicker.getValue();
                if (uday == '' || uday == null || uday == undefined || (uday.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) || (!uday.match(ValidationRegex.ATA_212_DATE))) {
                    mbox("ERROR", "Activity Date", "Please Choose valid Date Format");
                    return false;
                } else {
                    var newdate = new Date(selectDatePicker.getValue());
                    console.log("inside......................datePicker change", selectDatePicker.getValue());
                    var WeekNumber = newdate.getWeek();
                    console.log(WeekNumber);
                    var dates = getDateOfISOWeek(WeekNumber - 1, newdate.getFullYear());
                    console.log(dates);
                    var startdate = getDateOfISOWeek(WeekNumber - 1, newdate.getFullYear());
                    var d = new Date(newdate);
                    if (d.getDay() == 0) {
                        mbox("ERROR", "Activity Date", "The Selcted day is Sunday Please Select WeekDays");
                        createTimeSheetButton.setEnabled(false);
                        return false;
                    } else {
                        createTimeSheetButton.setEnabled(true);
                        console.log("start date.....,,,,,,", startdate);
                        var closedate = new Date(startdate).setDate(new Date(startdate).getDate() + 5);
                        console.log("close date.....,,,,,,", startdate.getTime());
                        console.log("Project Start date.....,,,,,,", StartD.getTime());
                        console.log("close date.....,,,,,,", EndD);
                        console.log("close date.....,,,,,,", StartD.getTime());
                        console.log("Project Start date.....,,,,,,", StartD);
                        console.log("Project Start date.....,,,,,,", startdate);
                        var TimeData = {};
                        TimeData.EntityName = "TimesheetData";
                        TimeData.Condition = [{
                            ColumnName: "WeekNumber",
                            Value: WeekNumber
                        }, {
                            ColumnName: "EmployeeName.UserId",
                            Value: sessionUserId
                        }, {
                            ColumnName: "ProjectName.ProjectName",
                            Value: ProjectCombo.getValue()
                        }]
                        TimeData.Projection = {
                            TimesheetsId: true,
                        };
                        TimeData.schemaName = schemaPackName;
                        TimeData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(TimeData),
                            dataType: "json",
                            async: false,
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(data) {
                                if (data.length != null && data.length != 0 && data.length != undefined) {
                                    console.log(data[0].TimesheetsId);
                                    timesheetid = data[0].TimesheetsId;
                                    datepickerflag = true;
                                } else {
                                    datepickerflag = false;
                                }
                            }
                        });
                    }
                }
            });
            TimeSheetPrintButton = new sap.ui.commons.Button({
                text: "Print",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    var TimeSheetData = TimesheetPrint;
                    var ProjectName = TimeSheetData[0].ProjectName.ProjectName;
                    var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                    sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                    TimesheetprintWindow = window.open("", "NGIMES", sOption);
                    TimesheetprintWindow.document.write("<html>");
                    TimesheetprintWindow.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}</style>");
                    TimesheetprintWindow.document.write("</head>");
                    TimesheetprintWindow.document.write("<body>");
                    TimesheetprintWindow.document.write('<input type="button" value="PRINT PAGE" onclick="window.focus();window.print();window.close();" />');
                    TimesheetprintWindow.document.write('<center><h2 style="font-family:Arial;">----Time Sheet Report----</h2></center>');
                    TimesheetprintWindow.document.write("<table ><tr><td><b>  ProjectName  </b></td><td>:" + ProjectName + "</td></tr></table>");
                    //*********Start  Work Order History Print**************//*  
                    var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ProjectName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Task Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Billable Hours</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Non-Billable Hours</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>TimeSheet Date</th>" + "</tr>";
                    for (var index = 0; index < TimeSheetData.length; index++) {
                        table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (index + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (TimeSheetData[index].ProjectName.ProjectName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (TimeSheetData[index].TaskName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (TimeSheetData[index].BillableHours) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (TimeSheetData[index].NonBillableHours) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (TimeSheetData[index].Status) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (TimeSheetData[index].TimesheetDate) + '</td>' + '</tr>';
                    }
                    TimesheetprintWindow.document.write('</table><br><br>');
                    TimesheetprintWindow.document.write(table1);
                    TimesheetprintWindow.document.write('</body></html>');
                    TimesheetprintWindow.window.stop();
                }
            });
            ProjectLabel = new sap.ui.commons.Label({
                text: "Select Project :",
                required: true,
                labelFor: "ProjectCombo"
            });
            ProjectCombo = new sap.ui.commons.DropdownBox({});
            ProjectCombo.setEditable(true);
            ProjectCombo.setTooltip("Select Project");
            customernameLabel = new sap.ui.commons.Label({
                text: "",
            });
            timesheetSD = new sap.ui.commons.Label({
                text: "",
            });
            timesheetED = new sap.ui.commons.Label({
                text: "",
            });
            projectnameLabel = new sap.ui.commons.Label({
                text: "",
            });
            StartDateLabel = new sap.ui.commons.Label({
                text: "",
            });
            CloseDateLabel = new sap.ui.commons.Label({
                text: "",
            });
            imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
            TaskLabel = new sap.ui.commons.Label({
                text: "Task Header :",
                required: true,
                labelFor: "TaskCombo"
            });
            TaskCombo = new sap.ui.commons.TextField();
            TaskCombo.setTooltip("Select Task");
            TaskDescriptionLabel = new sap.ui.commons.Label({
                text: "Task Description :",
                //required : true,
                labelFor: "Task Description"
            });
            TaskDescriptionTA = new sap.ui.commons.TextArea({
                tooltip: 'Task Description',
                width: '250px',
                height: '100px'
            });
            billableLabel = new sap.ui.commons.Label({
                text: "Enter Billable Hours :",
                required: true,
                labelFor: "billableTF"
            });
            billableTF = new sap.ui.commons.TextField({
                change: function(event) {
                    ServerResponse.setText("");
                }
            });
            billableTF.setEditable(false);
            nonbillableLabel = new sap.ui.commons.Label({
                text: "Enter Non Billable Hours :",
                required: true,
                labelFor: "nonbillableTF"
            });
            nonbillableTF = new sap.ui.commons.TextField({
                change: function(event) {
                    ServerResponse.setText("");
                }
            });
            nonbillableTF.setEnabled(false);
            nonbillableTF.setValue("0");

            function clearAllfields() {
                TaskCombo.setValue("");
                TaskDescriptionTA.setValue("");
                billableTF.setValue("");
                nonbillableTF.setValue("0");
                maintenanceEndTimeTF.setValue("");
                maintenanceEndTimeTF1.setValue("");
            }
            oTextView = new sap.ui.commons.TextView({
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
                    "ColumnName": "Project",
                    "BindingAttribute": "ProjectName/ProjectName",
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
                    "ColumnName": "Time From",
                    "BindingAttribute": "fromTime",
                    "width": "175px"
                }, {
                    "ColumnName": "Time To",
                    "BindingAttribute": "ToTime",
                    "width": "175px"
                }, {
                    "ColumnName": "TimesheetDate",
                    "BindingAttribute": "TimesheetDate",
                    "width": "175px"
                }, {
                    "ColumnName": "TimesheetId",
                    "BindingAttribute": "TimesheetId/TimesheetsId",
                    "width": "175px"
                }, {
                    "ColumnName": "User Id",
                    "BindingAttribute": "EmployeeName/UserId",
                    "width": "175px"
                }, {
                    "ColumnName": "Comments",
                    "BindingAttribute": "Comments",
                    "width": "175px"
                }, {
                    "ColumnName": "Task Description",
                    "BindingAttribute": "TaskDescription",
                    "width": "175px"
                }]
            };
            sopTable = new sap.ui.table.DataTable({
                title: "",
                visibleRowCount: 8,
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
                    text: "Task Description"
                }),
                template: new sap.ui.commons.TextField().bindProperty("value", "TaskDescription"),
                sortProperty: "TaskDescription",
                filterProperty: "TaskDescription"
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
                    text: "Date and Time"
                }),
                template: new sap.ui.commons.TextField().bindProperty("value", "Date and Time"),
                sortProperty: "Date and Time",
                filterProperty: "Date and Time"
            }));
            sopTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Time From"
                }),
                template: new sap.ui.commons.TextField().bindProperty("value", "fromTime"),
                sortProperty: "fromTime",
                filterProperty: "fromTime"
            }));
            sopTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Time To"
                }),
                template: new sap.ui.commons.TextField().bindProperty("value", "ToTime"),
                sortProperty: "ToTime",
                filterProperty: "ToTime"
            }));
            sopTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "TimeSheetId"
                }),
                template: new sap.ui.commons.TextField().bindProperty("value", "TimeSheetId"),
                sortProperty: "TimeSheetId",
                filterProperty: "TimeSheetId"
            }));
            sopTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "User Id"
                }),
                template: new sap.ui.commons.TextField().bindProperty("value", "User Id"),
                sortProperty: "User Id",
                filterProperty: "User Id"
            }));
            sopTable.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Comments"
                }),
                template: new sap.ui.commons.TextField().bindProperty("value", "Comments"),
                sortProperty: "Comments",
                filterProperty: "Comments"
            }));
            sopModel = new sap.ui.model.json.JSONModel();
            // Create App User button
            createTimeSheetButton = new sap.ui.commons.Button({
                text: "Save TimeSheet",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function(evt) {
                    if (maintenanceEndTimeTF.getValue() != null && maintenanceEndTimeTF.getValue() != undefined && maintenanceEndTimeTF.getValue() != '' && maintenanceEndTimeTF1.getValue() != null && maintenanceEndTimeTF1.getValue() != undefined && maintenanceEndTimeTF1.getValue() != '') {
                        var time = maintenanceEndTimeTF.getValue();
                        var hours = Number(time.match(/^(\d+)/)[1]);
                        var minutes = Number(time.match(/:(\d+)/)[1]);
                        var AMPM = time.match(/\s(.*)$/)[1];
                        if (AMPM == "PM" && hours < 12) hours = hours + 12;
                        if (AMPM == "AM" && hours == 12) hours = hours - 12;
                        var sHours = hours.toString();
                        var sMinutes = minutes.toString();
                        if (hours < 10) sHours = "0" + sHours;
                        if (minutes < 10) sMinutes = "0" + sMinutes;
                        var final1 = sHours + ":" + sMinutes;
                        var time1 = maintenanceEndTimeTF1.getValue();
                        var hours = Number(time1.match(/^(\d+)/)[1]);
                        var minutes = Number(time1.match(/:(\d+)/)[1]);
                        var AMPM = time1.match(/\s(.*)$/)[1];
                        if (AMPM == "PM" && hours < 12) hours = hours + 12;
                        if (AMPM == "AM" && hours == 12) hours = hours - 12;
                        var sHours = hours.toString();
                        var sMinutes = minutes.toString();
                        if (hours < 10) sHours = "0" + sHours;
                        if (minutes < 10) sMinutes = "0" + sMinutes;
                        var final2 = sHours + ":" + sMinutes;
                        if (final2 <= final1) {
                            mbox("ERROR", "Time", "Please select valid Time Duration");
                        } else {
                            var calculateagems = parseFloat(final2) - parseFloat(final1);
                            billableTF.setValue(calculateagems);
                            var uday = selectDatePicker.getValue();
                            if (timesheetid != "" || timesheetid != null || (!datepickerflag)) {
                                selectDatePicker.fireChange();
                            }
                            if (uday == '' || uday == null || uday == undefined || (uday.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) || (!uday.match(ValidationRegex.ATA_212_DATE))) {
                                return false;
                            } else {
                                if (datepickerflag) {
                                    var newdate = new Date(selectDatePicker.getValue());
                                    var WeekNumber = newdate.getWeek();
                                    if ((StartD.getTime() <= newdate.getTime()) && (newdate.getTime() <= EndD.getTime())) {
                                        createTimesheetRecord();
                                    } else {
                                        mbox("ERROR", "Select a Date Between the Project Duration", "Select a Date Between the Project Duration");
                                    }
                                } else {
                                    weekTimesheetId();
                                }
                            }
                        }
                    } else {
                        mbox("ERROR", "Info", "Please give valid details");
                    }
                }
            });

            function getDateOfISOWeek(w, y) {
                var simple = new Date(y, 0, 1 + (w - 1) * 7);
                var dow = simple.getDay();
                var ISOweekStart = simple;
                if (dow <= 4) ISOweekStart.setDate(simple.getDate() - simple.getDay() + 1);
                else ISOweekStart.setDate(simple.getDate() + 8 - simple.getDay());
                return ISOweekStart;
            }

            function weekTimesheetId() {
                createJSONData = {};
                oJSONEntityData = {};
                createJSONData.cmd = "CreateTimesheet";
                var newdate = new Date(selectDatePicker.getValue());
                var WeekNumber = newdate.getWeek();
                var startdate = getDateOfISOWeek(WeekNumber - 1, newdate.getFullYear());
                console.log(startdate);
                console.log(WeekNumber);
                var closedate = new Date(startdate).setDate(new Date(startdate).getDate() + 5);
                console.log(closedate);
                var closedate1 = new Date(closedate);
                console.log(closedate1);
                var oJSONEntityData1 = {
                    SubEntity: "ApplicationUser",
                    Key: {
                        UserId: sessionUserId
                    }
                };
                var oJSONEntityData3 = {
                    SubEntity: "Project",
                    Key: {
                        ProjectName: ProjectCombo.getValue()
                    }
                };
                oJSONEntityData.WeekNumber = WeekNumber;
                oJSONEntityData.StartDate = GetFormattedDate(startdate);
                oJSONEntityData.EndDate = GetFormattedDate(closedate1);
                oJSONEntityData.ProjectName = oJSONEntityData3;
                oJSONEntityData.EmployeeName = oJSONEntityData1;
                oJSONEntityData.Status = "CREATED";
                oJSONEntityData.Comments = "";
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
                        timesheetid = response;
                        if ((StartD.getTime() <= newdate.getTime()) && (newdate.getTime() <= EndD.getTime())) {
                            createTimesheetRecord();
                        } else {
                            mbox("ERROR", "Select a Date Between the Project Duration", "Select a Date Between the Project Duration");
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }

            function weekTimesheetId1() {
                createJSONData = {};
                oJSONEntityData = {};
                createJSONData.cmd = "CreateTimesheet";
                var newdate = new Date(selectDatePicker.getValue());
                var WeekNumber = newdate.getWeek();
                var startdate = getDateOfISOWeek(WeekNumber - 1, newdate.getFullYear());
                console.log(startdate);
                console.log(WeekNumber);
                var closedate = new Date(startdate).setDate(new Date(startdate).getDate() + 5);
                console.log(closedate);
                var closedate1 = new Date(closedate);
                console.log(closedate1);
                var oJSONEntityData1 = {
                    SubEntity: "ApplicationUser",
                    Key: {
                        UserId: sessionUserId
                    }
                };
                var oJSONEntityData3 = {
                    SubEntity: "Project",
                    Key: {
                        ProjectName: ProjectCombo.getValue()
                    }
                };
                oJSONEntityData.WeekNumber = WeekNumber;
                oJSONEntityData.StartDate = GetFormattedDate(startdate);
                oJSONEntityData.EndDate = GetFormattedDate(closedate1);
                oJSONEntityData.ProjectName = oJSONEntityData3;
                oJSONEntityData.EmployeeName = oJSONEntityData1;
                oJSONEntityData.Status = "CREATED";
                oJSONEntityData.Comments = "";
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
                        timesheetid = response;
                        if ((StartD.getTime() <= newdate.getTime()) && (newdate.getTime() <= EndD.getTime())) {
                            submitTimesheetRecord();
                        } else {
                            mbox("ERROR", "Select a Date Between the Project Duration", "Select a Date Between the Project Duration");
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }

            function createTimesheetRecord() {
                verifytimesheet();
                console.log("value............", timesheetflag);
                if (timesheetid != "" && timesheetid != null && (!timesheetflag)) {
                    if (TaskCombo.getValue() != "" && TaskCombo.getValue() != null && TaskCombo.getValue().charAt("0") !== " ") {
                        if (validateDate()) {
                            console.log("date successssssssssssss");
                            if (validateBillFields()) {
                                console.log("successssssssssssss");
                                if (validateBillFieldsCondition()) {
                                    console.log("Succeededdddddddddd");
                                    var createJSONData = {};
                                    var data = {};
                                    var oJSONEntityData3 = {
                                        SubEntity: "Project",
                                        Key: {
                                            ProjectName: ProjectCombo.getValue()
                                        }
                                    };
                                    var oJSONEntityData1 = {
                                        SubEntity: "ApplicationUser",
                                        Key: {
                                            UserId: sessionUserId
                                        }
                                    };
                                    var oJSONEntityData5 = {
                                        SubEntity: "TimesheetData",
                                        Key: {
                                            TimesheetsId: timesheetid
                                        }
                                    };
                                    var oJSONEntityData = {};
                                    oJSONEntityData.TaskName = TaskCombo.getValue();
                                    oJSONEntityData.TimesheetDate = selectDatePicker.getValue();
                                    oJSONEntityData.fromTime = maintenanceEndTimeTF.getValue();
                                    oJSONEntityData.ToTime = maintenanceEndTimeTF1.getValue();
                                    oJSONEntityData.TaskDescription = TaskDescriptionTA.getValue();
                                    oJSONEntityData.EmployeeName = oJSONEntityData1;
                                    oJSONEntityData.TimesheetId = oJSONEntityData5;
                                    oJSONEntityData.ProjectName = oJSONEntityData3;
                                    oJSONEntityData.BillableHours = parseFloat(billableTF.getValue());
                                    oJSONEntityData.NonBillableHours = parseFloat(nonbillableTF.getValue());
                                    oJSONEntityData.Status = "Created";
                                    oJSONEntityData.Comments = "";
                                    var oJSONEntity = {};
                                    oJSONEntity.TaskName = TaskCombo.getValue();
                                    oJSONEntity.fromTime = maintenanceEndTimeTF.getValue();
                                    oJSONEntity.ToTime = maintenanceEndTimeTF1.getValue();
                                    oJSONEntity.TaskDescription = TaskDescriptionTA.getValue();
                                    oJSONEntity.TimesheetDate = selectDatePicker.getValue();
                                    oJSONEntity.EmployeeName = sessionUserId;
                                    oJSONEntity.TimesheetId = timesheetid;
                                    oJSONEntity.ProjectName = ProjectCombo.getValue();
                                    oJSONEntity.BillableHours = billableTF.getValue();
                                    oJSONEntity.NonBillableHours = nonbillableTF.getValue();
                                    oJSONEntity.Status = "Created";
                                    oJSONEntity.Comments = "";
                                    createJSONData.EntityName = "TimesheetDataRecord";
                                    createJSONData.SessionUser = sessionUserId;
                                    createJSONData.JSONEntityData = oJSONEntityData;
                                    createJSONData.JSONEntity = oJSONEntity;
                                    if (timesheetrecordid == null) {
                                        timesheetrecordid = 0;
                                    }
                                    if (timesheetrecordid == "") {
                                        timesheetrecordid = 0;
                                    }
                                    createJSONData.KeyData = {
                                        TimesheetRecordId: timesheetrecordid
                                    };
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
                                            loadGrid();
                                            clearAllfields();
                                        },
                                        error: function(response) {
                                            console.log("Request Failed==>", response);
                                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                            else ServerResponse.setText("Invalid Service Name");
                                        },
                                    });
                                }
                            }
                        }
                    } else {
                        mbox("ERROR", "Tasks are Not Available For Selected Project", "Tasks are Not Available For Selected Project");
                    }
                } else {
                    mbox("ERROR", " A Task shouid have only one Timesheet ", "A Task shouid have only one Timesheet");
                }
            }

            function submitTimesheetRecord() {
                if (timesheetrecordid != "" && timesheetrecordid != undefined && timesheetrecordid != 0) {
                    console.log("sumitttt out value............", timesheetflag);
                    if (timesheetid != "" && timesheetid != null) {
                        var newdate = new Date(selectDatePicker.getValue());
                        if ((new Date(StartD).getTime() <= newdate.getTime()) && (newdate.getTime() <= new Date(EndD).getTime())) {
                            console.log("submit insidee value............", timesheetflag);
                            console.log("submit insidee valuetttttttttttt............", TaskCombo.getValue());
                            if (TaskCombo.getValue() != " " && TaskCombo.getValue() != null && TaskCombo.getValue().charAt("0") !== " ") {
                                if (validateDate()) {
                                    console.log("date successssssssssssss");
                                    if (validateBillFields()) {
                                        console.log("successssssssssssss");
                                        if (validateBillFieldsCondition()) {
                                            console.log("Succeededdddddddddd");
                                            var createJSONData = {};
                                            var data = {};
                                            var oJSONEntityData3 = {
                                                SubEntity: "Project",
                                                Key: {
                                                    ProjectName: ProjectCombo.getValue()
                                                }
                                            };
                                            var oJSONEntityData5 = {
                                                SubEntity: "TimesheetData",
                                                Key: {
                                                    TimesheetsId: timesheetid
                                                }
                                            };
                                            var oJSONEntityData1 = {
                                                SubEntity: "ApplicationUser",
                                                Key: {
                                                    UserId: sessionUserId
                                                }
                                            };
                                            var oJSONEntityData = {};
                                            oJSONEntityData.TaskName = TaskCombo.getValue();
                                            oJSONEntityData.TaskDescription = TaskDescriptionTA.getValue();
                                            oJSONEntityData.TimesheetDate = selectDatePicker.getValue();
                                            oJSONEntityData.fromTime = maintenanceEndTimeTF.getValue();
                                            oJSONEntityData.ToTime = maintenanceEndTimeTF1.getValue();
                                            oJSONEntityData.TimesheetId = oJSONEntityData5;
                                            oJSONEntityData.ProjectName = oJSONEntityData3;
                                            oJSONEntityData.EmployeeName = oJSONEntityData1;
                                            oJSONEntityData.BillableHours = billableTF.getValue();
                                            oJSONEntityData.NonBillableHours = nonbillableTF.getValue();
                                            oJSONEntityData.Status = "WAITING FOR APPROVAL";
                                            var oJSONEntity = {};
                                            oJSONEntity.TaskName = TaskCombo.getValue();
                                            oJSONEntity.TaskDescription = TaskDescriptionTA.getValue();
                                            oJSONEntity.TimesheetDate = selectDatePicker.getValue();
                                            oJSONEntity.TimesheetRecordId = timesheetrecordid;
                                            oJSONEntity.fromTime = maintenanceEndTimeTF.getValue();
                                            oJSONEntity.ToTime = maintenanceEndTimeTF1.getValue();
                                            oJSONEntity.EmployeeName = sessionUserId;
                                            oJSONEntity.TimesheetId = timesheetid;
                                            oJSONEntity.ProjectName = ProjectCombo.getValue();
                                            oJSONEntity.BillableHours = billableTF.getValue();
                                            oJSONEntity.NonBillableHours = nonbillableTF.getValue();
                                            oJSONEntity.Status = "WAITING FOR APPROVAL";
                                            createJSONData.EntityName = "TimesheetDataRecord";
                                            createJSONData.SessionUser = sessionUserId;
                                            createJSONData.JSONEntityData = oJSONEntityData;
                                            createJSONData.Id = timesheetid;
                                            createJSONData.KeyData = {
                                                TimesheetRecordId: timesheetrecordid
                                            };
                                            createJSONData.JSONEntity = oJSONEntity;
                                            createJSONData.schemaName = schemaPackName;
                                            createJSONData.cdsName = cdsName;
                                            $.ajax({
                                                type: "POST",
                                                url: "/" + schemaPackName + "/xsds/designer/AddOrUpdateTimeSheetDetails1.xsjs",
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
                                                    loadGrid();
                                                    createTimeSheetButton.setEnabled(true);
                                                    selectDatePicker.setEditable(true);
                                                    ProjectCombo.setEditable(true);
                                                    TaskCombo.setEditable(true);
                                                    clearAllfields();
                                                    selectDatePicker.setValue(((new Date()).getMonth() + 1).toString() + "/" + (new Date()).getDate().toString() + "/" + (new Date()).getFullYear().toString());
                                                },
                                                error: function(response) {
                                                    console.log("Request Failed==>", response);
                                                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                                    else ServerResponse.setText("Invalid Service Name");
                                                },
                                            });
                                        } else {
                                            console.log('in Else--------><><><><><');
                                            createTimeSheetButton.setEnabled(false);
                                        }
                                    } else {
                                        console.log('in Else--------><><><><><');
                                        createTimeSheetButton.setEnabled(false);
                                    }
                                }
                            } else {
                                mbox("ERROR", "Tasks are Not Available For Selected Project", "Tasks are Not Available For Selected Project");
                            }
                        } else {
                            mbox("ERROR", " select a Date Between timesheet Duration ", "select a Date Between timesheet Duration");
                        }
                    } else {
                        mbox("ERROR", " A Task shouid have only one Timesheet ", "A Task shouid have only one Timesheet");
                        //createTimeSheetButton.setEnabled(false);
                    }
                } else {
                    mbox("ERROR", "Select a Timesheet to submit ", "Select a timeSheet to submit");
                }
            }

            function deletTimesheetRecord() {
                deleteJSONData = {};
                deleteJSONData.schemaName = schemaPackName;
                deleteJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/DeleteService1.xsjs?RecordId=" + TimesheetRecordId,
                    contentType: "application/json",
                    data: JSON.stringify(deleteJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        ServerResponse.setText(response);
                        loadGrid();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            deleteButton = new sap.ui.commons.Button({
                text: "Delete",
                enabled: false,
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deletTimesheetRecord
            });
            // Create App User button
            submitTimeSheetButton = new sap.ui.commons.Button({
                text: "Submit TimeSheet",
                enabled: false,
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function(evt) {
                    var time = maintenanceEndTimeTF.getValue();
                    var hours = Number(time.match(/^(\d+)/)[1]);
                    var minutes = Number(time.match(/:(\d+)/)[1]);
                    var AMPM = time.match(/\s(.*)$/)[1];
                    if (AMPM == "PM" && hours < 12) hours = hours + 12;
                    if (AMPM == "AM" && hours == 12) hours = hours - 12;
                    var sHours = hours.toString();
                    var sMinutes = minutes.toString();
                    if (hours < 10) sHours = "0" + sHours;
                    if (minutes < 10) sMinutes = "0" + sMinutes;
                    var final1 = sHours + ":" + sMinutes;
                    var time1 = maintenanceEndTimeTF1.getValue();
                    var hours = Number(time1.match(/^(\d+)/)[1]);
                    var minutes = Number(time1.match(/:(\d+)/)[1]);
                    var AMPM = time1.match(/\s(.*)$/)[1];
                    if (AMPM == "PM" && hours < 12) hours = hours + 12;
                    if (AMPM == "AM" && hours == 12) hours = hours - 12;
                    var sHours = hours.toString();
                    var sMinutes = minutes.toString();
                    if (hours < 10) sHours = "0" + sHours;
                    if (minutes < 10) sMinutes = "0" + sMinutes;
                    var final2 = sHours + ":" + sMinutes;
                    if (final2 <= final1) {
                        mbox("ERROR", "Time", "Please select valid Time Duration");
                    } else {
                        var calculateagems = parseFloat(final2) - parseFloat(final1);
                        billableTF.setValue(calculateagems);
                        if (timesheetid != "" || timesheetid != null || (!datepickerflag)) {
                            selectDatePicker.fireChange();
                        }
                        if (datepickerflag) {
                            submitTimesheetRecord();
                        } else {
                            weekTimesheetId1();
                        }
                    }
                }
            });
            var selectedproject = ProjectCombo.getValue();
            console.log("selectedproject-" + selectedproject);
            ProjectCombo.attachChange(function() {
                ServerResponse.setText("");
                if (ProjectCombo.getValue() == "NBH") {
                    nonbillableTF.setEnabled(true);
                    nonbillableTF.setValue("");
                } else {
                    nonbillableTF.setEnabled(false);
                    nonbillableTF.setValue("0");
                }
                createTimeSheetButton.setEnabled(true);
                datepickerflag = false;
                loadGrid();
                selectDatePicker.setValue(((new Date()).getMonth() + 1).toString() + "/" + (new Date()).getDate().toString() + "/" + (new Date()).getFullYear().toString());
                var jsondata = {};
                jsondata.EntityName = "Project";
                jsondata.Condition = [{
                    ColumnName: "ProjectName",
                    Value: ProjectCombo.getValue(),
                }];
                jsondata.Projection = {
                    CustomerName: true,
                    StartDate: true,
                    CloseDate: true
                };
                jsondata.schemaName = schemaPackName;
                jsondata.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(jsondata),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        console.log(data.length);
                        if (data.length != 0) {
                            console.log("in iffffffffffffff");
                            customernameLabel.setText("Customer Name    :" + data[0].CustomerName);
                            customernameLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
                            projectnameLabel.setText("Project Titile    :" + ProjectCombo.getValue());
                            projectnameLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
                            StartDateLabel.setText("Project Start Date : " + data[0].StartDate);
                            StartD = new Date(data[0].StartDate);
                            EndD = new Date(data[0].CloseDate);
                            StartDateLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
                            CloseDateLabel.setText("Project Close Date : " + data[0].CloseDate);
                            CloseDateLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
                            CustomerName = data[0].CustomerName;
                            console.log("Image issssssssss" + data[0].CustomerName);
                            imagerender(data[0].CustomerName);
                        } else {
                            console.log("in elseeeeeeeeeeee");
                            mbox("ERROR", "Alternate Task Not Available", "Alternate Task Not Available");
                        }
                    }
                });
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }
        var TimesheetRecordId = "";
        sopTable.attachRowSelect(function(event) {
            console.log("in attach row");
            var rowindex = event.getParameter("rowContext");
            TimesheetRecordId = sopModel.getProperty("TimesheetRecordId", rowindex);
            var selectedRow = sopTable.getSelectedIndex();
            console.log('maniyhgyu', rowindex);
            if (selectedRow != -1) {
                if ((sopModel.getProperty("Status", rowindex) == "Created") || (sopModel.getProperty("Status", rowindex) == "REQUEST FOR CHANGES")) {
                    console.log("innnnnnnnnn ifffffffff", sopModel.getProperty("Status", rowindex));
                    submitTimeSheetButton.setEnabled(true);
                    deleteButton.setEnabled(true);
                    createTimeSheetButton.setEnabled(false);
                }
                if ((sopModel.getProperty("Status", rowindex) == "WAITING FOR APPROVAL") || (sopModel.getProperty("Status", rowindex) == "APPROVED")) {
                    console.log("innnnnnnnnn ifffffffff", sopModel.getProperty("Status", rowindex));
                    submitTimeSheetButton.setEnabled(false);
                    createTimeSheetButton.setEnabled(false);
                }
                timesheetrecordid = sopModel.getProperty("TimesheetRecordId", rowindex);
                billableTF.setValue(sopModel.getProperty("BillableHours", rowindex));
                TaskCombo.setValue(sopModel.getProperty("TaskName", rowindex));
                TaskDescriptionTA.setValue(sopModel.getProperty("TaskDescription", rowindex));
                nonbillableTF.setValue(sopModel.getProperty("NonBillableHours", rowindex));
                selectDatePicker.setValue(sopModel.getProperty("TimesheetDate", rowindex));
                maintenanceEndTimeTF.setValue(sopModel.getProperty("fromTime", rowindex));
                maintenanceEndTimeTF1.setValue(sopModel.getProperty("ToTime", rowindex));
                selectDatePicker.setEditable(false);
                ProjectCombo.setEditable(false);
                TaskCombo.setEditable(false);
            } else {
                submitTimeSheetButton.setEnabled(false);
                deleteButton.setEnabled(false);
                createTimeSheetButton.setEnabled(true);
                selectDatePicker.setEditable(true);
                ProjectCombo.setEditable(true);
                TaskCombo.setEditable(true);
                billableTF.setValue("");
                TaskCombo.setValue("");
                TaskDescriptionTA.setValue("");
                nonbillableTF.setValue("0");
                maintenanceEndTimeTF.setValue("");
                maintenanceEndTimeTF1.setValue("");
                timesheetrecordid = 0;
                selectDatePicker.setYyyymmdd(oDateFormat.format(new Date()));
            }
        })

        function validateBillFields() {
            if ((billableTF.getValue().match(/^[0-9 ]*$/)) && (billableTF.getValue().length <= 2) && (billableTF.getValue().charAt("0") !== " ")) {
                if ((nonbillableTF.getValue().match(/^[0-9 ]*$/)) && (nonbillableTF.getValue().length <= 2) && (nonbillableTF.getValue().charAt("0") !== " ")) {
                    return true;
                } else {
                    mbox("ERROR", "Billable and Non-Billable fields", "Only Numeric values allowed");
                    return false;
                }
            } else {
                mbox("ERROR", "Billable and Non-Billable fields", "Billable and Non-Billable Must Be Numeric");
                return false;
            }
        }

        function imagerender(custname) {
            var fileService = "/" + schemaPackName + "/xsds/designer/imageFileService.xsjs?CustomerName=" + custname + "&ReloadCount=" + (++ReloadCount);
            var oImg = new sap.ui.commons.Image({
                src: fileService,
                alt: CustomerName,
                tooltip: 'Picture of Customer',
                height: '100px',
                width: '150px'
            });
            imageCell.removeAllContent();
            imageCell.setColSpan(2);
            imageCell.addContent(oImg);
            oImg.rerender();
        }

        function validateBillFieldsCondition() {
            var flag = false;
            console.log("in validateBillFieldsCondition");
            if (billableTF.getValue() !== '' && nonbillableTF.getValue() !== '') {
                if (billableTF.getValue() <= 12) {
                    if (nonbillableTF.getValue() <= 4) {
                        flag = true;
                    } else {
                        mbox("ERROR", "Non-Billable fields", "Non-Billable hours should not more than 4 hrs");
                        flag = false;
                    }
                } else {
                    mbox("ERROR", "Billable and Non-Billable fields", "Billable hours should not more than 12 hrs");
                    flag = false;
                }
            } else {
                mbox("ERROR", "Billable and Non-Billable fields", "Billable and Non-Billable hours should not be empty");
                flag = false;
            }
            return flag;
        }

        function validateDate() {
            var currentDate = new Date();
            var currentDate1 = new Date();
            console.log("date 31 days ago....." + currentDate1.setDate(currentDate1.getDate() - 31));
            var checkconvdate = new Date(currentDate1);
            console.log("after conversion....." + checkconvdate);
            var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            console.log("currentdate-", currentDate);
            var month = monthNames[currentDate.getMonth()];
            var day = currentDate.getDate();
            var year = currentDate.getFullYear();
            var date = month + ' ' + day + ', ' + year;
            console.log("date is......" + date);
            var month1 = monthNames[checkconvdate.getMonth()];
            var day1 = checkconvdate.getDate();
            var year1 = checkconvdate.getFullYear();
            var date1 = month1 + ' ' + day1 + ', ' + year1;
            console.log("date1 is......" + date1);
            var selecteddate = selectDatePicker.getValue();
            var currentDate = new Date(date);
            console.log("final currentDate issssssssss........." + currentDate);
            var selectednewdate = new Date(selecteddate);
            console.log("final selected date issssss........." + selectednewdate);
            var conditiondate = new Date(date1);
            console.log("condition date issssss........." + conditiondate);
            if (selectednewdate >= conditiondate && selectednewdate <= currentDate) {
                console.log("in validateDate ifffffffffffffff");
                return true;
            } else {
                console.log("in validateDate elseeeeeeeeeeeee");
                mbox("ERROR", "Select Date", "Invalid Date Selection");
                return false;
            }
        }
        // this function is use to set layout of timesheet ui
        function setLayouts() {
            bomItemModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '1070px',
                columns: 5,
                widths: ['160px', '260px', '200px', '200px', '100px']
            });
            var sopMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            bomItemModificationLayout.createRow(ProjectLabel, ProjectCombo, StartDateLabel, CloseDateLabel);
            bomItemModificationLayout.createRow(TaskLabel, TaskCombo);
            bomItemModificationLayout.createRow(TaskDescriptionLabel, TaskDescriptionTA);
            TextMain = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '1070px',
                columns: 7,
                widths: ['145px', '170px', '70px', '190px', '60px', '140px', '215px']
            });
            TextMain.createRow(dateLabel, selectDatePicker, maintenanceEndTimeLabel, maintenanceEndTimeTF, maintenanceEndTimeLabel1, maintenanceEndTimeTF1, " ");
            bomItemModificationLayout.createRow("");
            serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC1.setColSpan(10);
            serverResponseMLC1.addContent(TextMain);
            bomItemModificationLayout.createRow(serverResponseMLC1);
            bomItemModificationLayout.createRow("");
            bomItemModificationLayout.createRow(billableLabel, billableTF);
            bomItemModificationLayout.createRow(nonbillableLabel, nonbillableTF);
            subTextMain = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '1070px',
                columns: 1,
                widths: ['1070px']
            });
            subTextMain.createRow(ServerResponse);
            serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC1.setColSpan(10);
            serverResponseMLC1.addContent(subTextMain);
            bomItemModificationLayout.createRow(serverResponseMLC1);
            bomItemModificationLayout.createRow(createTimeSheetButton, submitTimeSheetButton, deleteButton, TimeSheetPrintButton);
            sopMLC.addContent(sopTable);
            sopMLC.setColSpan(10);
            bomItemModificationLayout.createRow(sopMLC);
        }
        return bomItemModificationLayout;
    }
});