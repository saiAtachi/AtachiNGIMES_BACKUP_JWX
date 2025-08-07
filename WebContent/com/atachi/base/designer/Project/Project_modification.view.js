sap.ui.jsview("com.atachi.base.designer.Project.Project_modification", {
    		getControllerName: function () {
    			return "com.atachi.base.designer.Project.Project_modification";
    		},
    	createContent: function (oController) {
		        var ProjectNameCombo 			= null;
		        var ProjectNameComboLabel 		= null;
		        var Description 				= null;
		        var descriptionTF 				= null;
		        var customerlbl 				= null;
		        var CustomerCombo 				= null;
		        var startDPlbl 					= null;
		        var startDatePicker 			= null;
		        var Customertype 				= null;
		        var closeDPlbl 					= null;
		        var closeDatePicker 			= null;
		        var createProjectButton 		= null;
		        var projectModificationLayout 	= null;
		        var deleteProjectButton 		= null;
		        var ProjectNameFlag 			= null;
		        var DescriptionFlag 			= null;
		        var startDPlbl 					= null;
		        var closeDPlbl 					= null;
		        CustomerComboFlag 				= null;
		        
		        startDPlblFlag 					= false;
		        closeDPlblFlag 					= false;
		        ProjectNameFlag 				= false;
		        DescriptionFlag 				= false;
		        
		        var todayDate = new Date();
		        todayDate.setDate(todayDate.getDate());
		        console.log(todayDate);
		        var minimumdate = new Date();
		        minimumdate.setMonth(minimumdate.getMonth() - 1);
		        minimumdate.setDate(minimumdate.getDate());
		        console.log(minimumdate);
		        createProjectComponents();
		        setLayouts();
		        loadcustomers();
		
		        function findMonthVal(MonthVal) {
		            var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
		                              "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
		            for (var i = 0; i < monthNames.length; i++) {
		                if (MonthVal == monthNames[i]) {
		                    return i;
		                }
		            }
		        }
		        startDatePicker.attachChange(function (oEvent) {
		            console.log(new Date().setDate(new Date(startDatePicker.getValue()).getDate() + 7));
		            var closedate = new Date().setDate(new Date(startDatePicker.getValue()).getDate() + 7);
		            console.log(new Date(closedate).getFullYear().toString() + new Date(closedate).getMonth().toString() + new Date(closedate).getDate().toString());
		            closeDatePicker.setValue((new Date(closedate).getMonth() + 1).toString() + "/" + new Date(closedate).getDate().toString() + "/" + new Date(closedate).getFullYear().toString());
		           
		        });
		
		        function verifyInputField() {
		          
		            var StartDate = startDatePicker.getValue();
		            var CloseDate = closeDatePicker.getValue();
		            if (!ProjectNameFlag || ProjectNameCombo.getValue() == '') {
		                ProjectNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Project Name", "Project Name must not be Empty and It Should not more than 50 char");
		                return false;
		            }
		            if (!DescriptionFlag || descriptionTF.getValue() == '') {
		                descriptionTF.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "description", "description must not be Empty");
		                return false;
		            }
		            if (CustomerCombo.getValue() == "Please Select") {
		                CustomerCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Customer", "Please Select Customer");
		                return false;
		            }
		            if (!StartDate.match(ValidationRegex.ATA_212_DATE)) {
		                startDatePicker.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "startDate", "Choose Valid Date");
		                return false;
		            }
		            if (!CloseDate.match(ValidationRegex.ATA_212_DATE)) {
		                closeDatePicker.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "closeDate", "Choose Valid Date");
		                return false;
		            }
		            if (startDatePicker.getValue() != null && startDatePicker.getValue() != undefined && startDatePicker.getValue() != '' && closeDatePicker.getValue() != null && closeDatePicker.getValue() != undefined && closeDatePicker.getValue() != '') {
		                var startday = startDatePicker.getValue()
		                    .split("/");
		                var startMonthVal = startday[0];
		                var startdayVal = startday[1];
		                var startYearVal = startday[2];
		                console.log("startMonthVal-", startMonthVal);
		                console.log("startdayVal-", startdayVal);
		                console.log("startYearVal-", startYearVal);
		                var endday = closeDatePicker.getValue().split("/");
		                var eday = endday[1].split(",");
		                var endMonthVal = endday[0];
		                var enddayVal = endday[1];
		                var endYearVal = endday[2];
		                console.log("endMonthVal-", endMonthVal);
		                console.log("enddayVal-", enddayVal);
		                console.log("endYearVal-", endYearVal);
		                if (startYearVal < endYearVal) {
		                    console.log("end year greater than start year");
		                    return true;
		                } else if (startYearVal == endYearVal) {
		                    console.log("end year equal start year");
		                    if (startMonthVal < endMonthVal) {
		                        console.log("end month greater than start month");
		                        return true;
		                    } else if (startMonthVal == endMonthVal) {
		                        console.log("end month equal to start month");
		                        if (startdayVal < enddayVal) {
		                            console.log("end day greater than start day");
		                            return true;
		                        }else{
		                            mbox("ERROR", "Date", "Select Valid Date Format");
		                            return false;
		                        }
		                    } else {
		                        mbox("ERROR", "Date", "Select Valid Date Format");
		                        return false;
		                    }
		                } else {
		                    mbox("ERROR", "Date", "Select Valid Date Format");
		                    return false;
		                }
		            }
		        }
		        if (objectKeyGlobal != "Project") {
		            ProjectNameCombo.setValue(objectKeyGlobal);
		            try {
		                ProjectNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                ProjectName: objectKeyGlobal
		            };
		        } else {
		            console.log("Ignore this Message=else");
		        }
		
		        function loadProject1() {
		            var customerget = {};
		            customerget.EntityName = "Project";
		            customerget.Projection = {
		                ProjectName		: true,
		                Description		: true,
		                CustomerName	: true,
		                AddressType		: true,
		                StartDate		: true,
		                CloseDate		: true
		            };
		            customerget.schemaName = schemaPackName;
		            customerget.cdsName    = cdsName;
		            
		            $.ajax({
			                type			: "POST",
			                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                contentType		: "application/json",
			                data			: JSON.stringify(customerget),
			                dataType		: "json",
			                beforeSend		: function (data) {sap.ui.core.BusyIndicator.show(0);},
			                complete		: function (data) {sap.ui.core.BusyIndicator.hide();},
			                success: function (data) {
			                    if (data != null && data.length !== 0) {
			                        CustomerCombo.setValue(data[i].CustomerName);
			                        CustomerCombo.fireChange();
			                        descriptionTF.setText(data[i].Description);
			                        startDatePicker.setValue(data[i].StartDate);
			                    }
			                }
		             });
		         }
		
		        function loadcustomers() {
		            CustomerCombo.removeAllItems();
		            CustomerCombo.addItem(new sap.ui.core.ListItem({
		                text: "Please Select"
		            }));
		            var customerget = {};
		            customerget.EntityName = "Customer";
		            customerget.Projection = {
		                CustomerName: true,
		                AddressType	: true
		            };
		            customerget.schemaName = schemaPackName;
		            customerget.cdsName    = cdsName;
		            
		            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(customerget),
			                dataType	: "json",
			                beforeSend	: function (data) {sap.ui.core.BusyIndicator.show(0);},
			                complete: function (data) {sap.ui.core.BusyIndicator.hide();},
			                success: function (data) {
			                    if (data != null && data.length !== 0) {
			                        for (var i = 0; i < data.length; i++) {
			                            if ((data[i].CustomerName != "") && (data[i].CustomerName != null)) {
			                                console.log("customer data loading" + data[i].CustomerName);
			                                CustomerCombo.addItem(new sap.ui.core.ListItem({
			                                    text: data[i].CustomerName,
			                                    key: data[i].AddressType
			                                }));
			                            }
			                        }
			                    }
			                }
		             });
		        }
		        
		        Customertype = CustomerCombo.getSelectedKey();
		        CustomerCombo.attachChange(function (oEvent) {
		            Customertype = oEvent.oSource.getSelectedKey();
		            console.log('Customertype: ', Customertype);
		        });
		        
		        function createProjectComponents() {
		                ProjectNameCombo = new sap.ui.commons.ComboBox({
		                    change: function () {
		                        ProjectNameFlag = false;
		                        var currentValue = this.getValue();
		                        this.setValueState(sap.ui.core.ValueState.Error);
		                        if (currentValue == '') mbox("ERROR", "Project Name", "Project name must not be empty");
		                        else if (currentValue.length > ValidationLimits.ATA_176_CUST_CUSTOMERPHONE_MAX_LENGTH) mbox("ERROR", "Project Name", ValidationMessages.ATA_0118_CUSTEPHONE_LEVEL_LENGTH_MAX_ERROR);
		                        else {
		                            this.setValueState(sap.ui.core.ValueState.Success);
		                            ProjectNameFlag = true;
		                            loadProjectDetails();
		                        }
		                    }
		                });
		                
		                ProjectNameCombo.setEditable(true);
		
		                ProjectNameComboLabel = new sap.ui.commons.Label({
		                    text		: "Select or Enter Project:",
		                    required	: true,
		                    labelFor	: "ProjectNameCombo"
		                });
		                
		                Description = new sap.ui.commons.Label({
		                    text		: "Enter description :",
		                    required	: true,
		                    labelFor	: "descriptionTF"
		                });
		                
		                descriptionTF = new sap.ui.commons.TextArea({
		                    change: function () {
		                        DescriptionFlag = false;
		                        var currentValue = this.getValue();
		                        this.setValueState(sap.ui.core.ValueState.Error);
		                        if (currentValue == '') mbox("ERROR", "Description", ValidationMessages.ATA_0016_EMPTY);
		                        else {
		                            this.setValueState(sap.ui.core.ValueState.Success);
		                            DescriptionFlag = true;
		                        }
		                    }
		                });
		                
		                var data = {
		                    dataValue: new Date()
		                };
		                
		                var data1 = {
		                    dataValue1: new Date()
		                };
		                
		                var oModel1 = new sap.ui.model.json.JSONModel();
		                oModel1.setData(data1);
		                sap.ui.getCore().setModel(oModel1);
		                var oModel = new sap.ui.model.json.JSONModel();
		                oModel.setData(data);
		                sap.ui.getCore().setModel(oModel);
		                
		                customerlbl = new sap.ui.commons.Label({
		                    text	: "Select customer :",
		                    required: true,
		                    labelFor: "CustomerCombo"
		                });
		                
		                CustomerCombo = new sap.ui.commons.DropdownBox({
		                    change: function () {
		                        CustomerComboFlag = false;
		                        var currentValue = this.getValue();
		                        this.setValueState(sap.ui.core.ValueState.Error);
		                        if (currentValue == '') 
		                        	mbox("ERROR", "Customer", ValidationMessages.ATA_0016_EMPTY);
		                        else {
		                            this.setValueState(sap.ui.core.ValueState.Success);
		                            CustomerComboFlag = true;
		                        }
		                    }
		                });
		                
		                CustomerCombo.setEditable(true);
		                startDPlbl = new sap.ui.commons.Label({
		                    text: "Start Date :",
		                    required: true,
		                    labelFor: "startDatePicker",
		                });
		                
		                startDatePicker = new sap.ui.commons.DatePicker({
		                        width: "10em",
		                        value: {
		                            path: "/dataValue",
		                            readonly: "true",
		                            type: new sap.ui.model.type.Date({
		                                pattern: "MM/dd/yyyy"
		                            }, {
		                                maximum: todayDate
		                            })
		                        },change: function () {
		                            startDPlblFlag = false;
		                            var currentValue = this.getValue();
		                            this.setValueState(sap.ui.core.ValueState.Error);
		                            if (currentValue == '') mbox("ERROR", "Start Date", ValidationMessages.ATA_0016_EMPTY);
		                            else if (currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
		                            	mbox("ERROR", "Start Date", "Please Choose valid Date Format");
		                            else {
		                                this.setValueState(sap.ui.core.ValueState.Success);
		                                startDPlblFlag = true;
		                            }
		                        }
		                    }).setTooltip("Select Date");
		                closeDPlbl = new sap.ui.commons.Label({
		                    text	: "Close Date :",
		                    required: true,
		                    labelFor: "CloseDatePicker"
		                });
		                closeDatePicker = new sap.ui.commons.DatePicker({
		                        width: "10em",
		                        value: {
		                            path: "/dataValue1",
		                            readonly: "true",
		                            type: new sap.ui.model.type.Date({
		                                pattern: "MM/dd/yyyy"
		                            })
		                        },change: function () {
		                            closeDPlblFlag = false;
		                            var currentValue = this.getValue();
		                            this.setValueState(sap.ui.core.ValueState.Error);
		                            if (currentValue == '') 
		                            	mbox("ERROR", "close Date", ValidationMessages.ATA_0016_EMPTY);
		                            else if (currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
		                            	mbox("ERROR", "Close Date", "Please Choose valid Date Format");
		                            else {
		                                this.setValueState(sap.ui.core.ValueState.Success);
		                                closeDPlblFlag = true;
		                            }
		                        }
		                    }).setTooltip("Select Date");
		                
		                startDatePicker.attachValidationError(function (oEvent) {
		                    var oElement = oEvent.getParameter("element");
		                    console.log(oElement);
		                    var sHtml = "Enter error syntax";
		                    oElement.setValueState("Error");
		                });
		                
		                startDatePicker.attachValidationSuccess(function (oEvent) {
		                    var oElement = oEvent.getParameter("element");
		                    console.log(oElement);
		                    oElement.setTooltip("");
		                    oElement.setValueState("None");
		                });
		                
		                createProjectButton = new sap.ui.commons.Button({
		                    text	: "Add / Modify Project",
		                    style	: sap.ui.commons.ButtonStyle.Accept,
		                    press	: createBomItem
		                });
		                
		                deleteProjectButton = new sap.ui.commons.Button({
		                    text	: "Remove Project",
		                    style	: sap.ui.commons.ButtonStyle.Accept,
		                    press	: deleteBomItem
		                });
		                
		          
		                function loadProjectDetails() {
		                    bomItemChangeModel = new sap.ui.model.json.JSONModel();
		                    selectedProjectName = ProjectNameCombo.getValue();
		                    singleProjectModel = new sap.ui.model.json.JSONModel();
		                    var oAttributeMapData = {};
		                    oAttributeMapData.EntityName = "Project";
		                    oAttributeMapData.Condition = [{
		                        ColumnName: "ProjectName",
		                        Value: selectedProjectName
		                    }];
		                    oAttributeMapData.Projection = {
		                        ProjectName		: true,
		                        Description		: true,
		                        CustomerName	: true,
		                        StartDate		: true,
		                        CloseDate		: true
		                    };
		                    oAttributeMapData.schemaName = schemaPackName;
		                    oAttributeMapData.cdsName    = cdsName;
		                    
		                    $.ajax({
			                        type		: "POST",
			                        url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                        contentType	: "application/json",
			                        data		: JSON.stringify(oAttributeMapData),
			                        dataType	: "json",
			                        beforeSend	: function (data) { sap.ui.core.BusyIndicator.show(0);},
			                        complete	: function (data) {sap.ui.core.BusyIndicator.hide();},
			                        success		: function (data) {
			                            if (data.length > 0) {
			                                if (data[0].Description != null && data[0].Description != '') {
			                                    descriptionTF.setValue(data[0].Description);
			                                    DescriptionFlag = true;
			                                }
			                                CustomerCombo.setValue(data[0].CustomerName);
			                                jQuery.sap.require("sap.ui.core.format.DateFormat");
			                                startDatePicker.setValue(data[0].StartDate);
			                                closeDatePicker.setValue(data[0].CloseDate);
			                            } else {
			                                descriptionTF.setValue("");
			                                CustomerCombo.setValue("");
			                                startDatePicker.setValue("");
			                                closeDatePicker.setValue("");
			                            }
			                        }
		                    });
		                }
		                ServerResponse = new sap.ui.commons.TextView({
		                    design: sap.ui.commons.TextViewDesign.H5
		                });
		            }
		        
		        function createBomItem() {
		                if (verifyInputField()) {
		                    var createJSONData = {};
		                    var data = {};
		                    var ProjectName = ProjectNameCombo.getValue();
		                    var text = '{"CustomerKey":{"CustomerName":"' + CustomerCombo.getValue() + '"}}';
		                    var oJSONEntityData = {};
		                    objectKeyGlobal = ProjectName;
		                    oJSONEntityData.CustomerName = CustomerCombo.getValue();
		                    oJSONEntityData.AddressType = Customertype;
		                    oJSONEntityData.ProjectName = ProjectName;
		                    oJSONEntityData.Description = descriptionTF.getValue();
		                    console.log("After............");
		                    oJSONEntityData.StartDate = startDatePicker.getValue();
		                    oJSONEntityData.CloseDate = closeDatePicker.getValue();
		                    console.log("close date is............" + closeDatePicker.getValue());
		                    createJSONData.EntityName = "Project";
		                    createJSONData.SessionUser = sessionUserId;
		                    createJSONData.JSONEntityData = oJSONEntityData;
		                    createJSONData.KeyData = {
		                        ProjectName: ProjectName
		                    };
		                    
		                    createJSONData.schemaName = schemaPackName;
		                    createJSONData.cdsName    = cdsName;
		                    
		                    $.ajax({
			                        type		: "POST",
			                        url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateProjects.xsjs",
			                        contentType	: "application/json",
			                        data		: JSON.stringify(createJSONData),
			                        dataType	: "json",
			                        beforeSend	: function (data) {sap.ui.core.BusyIndicator.show(0);},
			                        complete	: function (data) {sap.ui.core.BusyIndicator.hide();},
			                        success		: function (response) {
			                            console.log("Result==>", response);
			                            ServerResponse.setText("Project successfully created");
			                            refreshBomItemNode();
			                        },error: function (response) {
			                            console.log("Request Failed==>", response);
			                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                            else ServerResponse.setText("Invalid Service Name");
			                        },
		                    });
		                }
		            }
		        
		        function deleteBomItem() {
		                if (verifyInputField()) {
		                    var deleteJSONData 			= {};
		                    var ProjectName 			= ProjectNameCombo.getValue();
		                    objectKeyGlobal 			= ProjectName;
		                    deleteJSONData.EntityName 	= "Project";
		                    deleteJSONData.SessionUser 	= sessionUserId;
		                    deleteJSONData.KeyData = {
		                        ProjectName: ProjectName
		                    };
		                    ENTITY_BASED_KEY = deleteJSONData.KeyData;
		                    deleteJSONData.schemaName = schemaPackName;
		                    deleteJSONData.cdsName    = cdsName;
		                    
		                    $.ajax({
			                        type		: "POST",
			                        url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
			                        contentType	: "application/json",
			                        data		: JSON.stringify(deleteJSONData),
			                        dataType	: "json",
			                        beforeSend	: function (data) {sap.ui.core.BusyIndicator.show(0);},
			                        complete	: function (data) {sap.ui.core.BusyIndicator.hide();},
			                        success		: function (response) {
			                            ServerResponse.setText("Object successfully Deleted");
			                            refreshBomItemNode();
			                        },error: function (response) {
			                            console.log("Request Failed==>", response);
			                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                            else ServerResponse.setText("Invalid Service Name");
			                        },
		                    });
		                }
		            }
		        
		        function refreshBomItemNode() {
		                var viewData 		= {};
		                viewData.EntityName = "Project";
		                viewData.Projection = {
		                    ProjectName: true
		                };
		                viewData.OrderBy = [{
		                    ColumnName: "ProjectName",
		                    Desc: false
		               }];
		                
		                viewData.schemaName = schemaPackName;
		                viewData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(viewData),
			                    dataType	: "json",
			                    beforeSend	: function (data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function (data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function (response) {
			                        console.log("Result==>", response);
			                        var ProjectModel = new sap.ui.model.json.JSONModel();
			                        ProjectModel.setData({
			                            ProjectRows: response
			                        });
			                        sap.ui.getCore()
			                            .setModel(ProjectModel, "ProjectModel");
			                    },error: function (response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            }
		        
		        function setLayouts() {
		            projectModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed		: true,
		                width			: '680px',
		                columns			: 5,
		                widths			: ['160px', '160px', '160px',
		                      			   	'140px', '50px']
		            });
		            
		            projectModificationLayout.createRow(ProjectNameComboLabel, ProjectNameCombo);
		            projectModificationLayout.createRow(Description, descriptionTF);
		            projectModificationLayout.createRow(customerlbl, CustomerCombo);
		            projectModificationLayout.createRow(startDPlbl, startDatePicker);
		            projectModificationLayout.createRow(closeDPlbl, closeDatePicker);
		            projectModificationLayout.createRow(createProjectButton, deleteProjectButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            projectModificationLayout.createRow(serverResponseMLC);
		        }
		        	return projectModificationLayout;
    }
});
