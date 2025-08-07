var planOrderNumber = null;
var bomconsumptionPlanTable = null;
sap.ui.jsview("com.atachi.base.shopfloor.Create_PlanOrder", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Create_PlanOrder";
    },
    createContent: function(oController) {
        // creating layout for unit history.
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['160px', '160px', '160px', '160px', '160px', '130px', '130px', '10px']
        });
        var partLabel = new sap.ui.commons.Label({
            text: "FG Part Name:",
            required: true,
            labelFor: "parts Dropbox"
        });
        var partUomText = new sap.ui.commons.Label();
        var partDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
       /* partDropBox.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));*/
        var partSFGLabel = new sap.ui.commons.Label({
            text: "SFG Part Name:",
            required: true,
            labelFor: "parts Dropbox"
        });
        var partSFGDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        var partTypeLbl = new sap.ui.commons.Label({
            text: "Product Type:",
            required: true,
            labelFor: "Product Type"
        });
        var partTypeText = new sap.ui.commons.TextField();
        partTypeText.setPlaceholder("Product Type");
        partTypeText.setEnabled(false);
        var partDescriptionLbl = new sap.ui.commons.Label({
            text: "Product Description:",
            labelFor: "ProductDescription"
        });
        var partDescriptionText = new sap.ui.commons.TextField({
        	change: function() {
                var currentValue = this.getValue();
                partDescriptionTextFlage = false
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.length > 50) 
                	mbox("ERROR", "Product Description", "Product Description Can Not Be Morethan 50 Characters.");
                 else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    partDescriptionTextFlage = true;
                }
            }
        });
        partDescriptionText.setPlaceholder("Description");
        var plannedQtyFlag = true;
        //var datePickerFlage = true;
        var shiftFlage=true;
        var factoryFlage=true;
        var customerFlage=true;
        partDescriptionTextFlage=true;
        var selectedarray=[];
        var quantityLbl = new sap.ui.commons.Label({
            text: "Quantity:",
            required: true,
            labelFor: "Quantity"
        });
        var quantityText = new sap.ui.commons.TextField({
            change: function() {
                var currentValue = this.getValue();
                plannedQtyFlag = false
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.length > ValidationLimits.ATA_113_BOMITEM_PLANNEDQTY_MAX_LENGTH) 
                	mbox("ERROR", "Quantity", ValidationMessages.ATA_0023_BOMITEM_PLANNEDQRY_LENGTH_MAX_ERROR);
                else if (currentValue.length=="") 
                	mbox("ERROR", "Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (quantityText.getValue().length>6) 
                  mbox("ERROR", "Quantity", "This Field Can not Accept More Than 6 Digits");
                 else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) 
                	mbox("ERROR", "Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else if (parseFloat(currentValue) <= 0) 
                	mbox("ERROR", "Quantity", "Please Enter Quantity Greater than Zero");
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    plannedQtyFlag = true;
                }
            }
        });
        quantityText.setPlaceholder("Quantity");
        var manufacturingDateLbl = new sap.ui.commons.Label({
            text: "Manufacturing Date:",
            required: true,
            labelFor: "Manufacturing Date"
        });
        var createdDate="";
    	
        //var manufacturingDateText = new sap.ui.commons.DatePicker({
       /* var manufacturingDateText = new sap.m.DatePicker({
            //width: "10em",
        	//width:'150px',
            value: {
                path: "/dateValue",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                    pattern: "yyyy-MM-dd"
                }),
        strictParsing: true
            }
        }).setTooltip("Select Manufacturing Date");*/
        //alert(manufacturingDateText.setWidth(3em));
       // manufacturingDateText.setWidth("3em")
        //manufacturingDateText.setPlaceholder("ManufacturingDate");
        
       /* manufacturingDateText.attachChange(function(oEvent) {
        	//alert(manufacturingDateText.getValue());
        	//alert(new Date(manufacturingDateText.getValue()));
            datePickerFlage = false;
            if (oEvent.getParameter("invalidValue")) {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                datePickerFlage = true;
            }
        });*/
        var shiftLbl = new sap.ui.commons.Label({
            text: "Shift:",
            required: true,
            labelFor: "Shift"
        });
        var shiftText = new sap.ui.commons.DropdownBox();
        shiftText.setPlaceholder("Shift");
        shiftText.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        shiftText.attachChange(function(oEvent) {
            
            if (shiftText.getValue()=="Select") {
            	shiftFlage = false;
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                shiftFlage = true;
            }
        });
        var factoryLbl = new sap.ui.commons.Label({
            text: "Factory Name:",
            required: true,
            labelFor: "Factory"
        });
        var factoryText = new sap.ui.commons.DropdownBox();
        factoryText.setPlaceholder("Factory");
        factoryText.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        factoryText.attachChange(function(oEvent) {
            
            if (factoryText.getValue()=="Select") {
            	factoryFlage = false;
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                factoryFlage = true;
            }
        });
        var customerLbl = new sap.ui.commons.Label({
            text: "Customer Name:",
            required: true,
            labelFor: "Customer"
        });
        var customerText = new sap.ui.commons.DropdownBox();
        customerText.setPlaceholder("Customer");
        customerText.attachChange(function(oEvent) {
            
            if (customerText.getValue()=="Select") {
            	customerFlage = false;
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
                customerFlage = true;
            }
        });
        var statusLbl = new sap.ui.commons.Label({
            text: "Status:",
            required: true,
            labelFor: "Status"
        });
        var statusText = new sap.ui.commons.DropdownBox();
        statusText.setPlaceholder("Status");
        var orderCreate = new sap.ui.commons.Button({
            text: "Create",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: orderCreates
        });
        var orderModify = new sap.ui.commons.Button({
            text: "Modify",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: orderModify
        });
        var orderDelete = new sap.ui.commons.Button({
            text: "Delete",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: orderDelete
        });
        var bomconsumptionPlanTable = new sap.ui.table.DataTable({
            title: "PlanOrder History",
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        function verifyInput() {
          /*  var currentDate = new Date();
            var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            console.log("currentdate-", currentDate);
            var month = monthNames[currentDate.getMonth()];
            var day = currentDate.getDate();
            var year = currentDate.getFullYear();
            var date = month + ' ' + day + ', ' + year;
           // var selecteddate = manufacturingDateText.getValue();
            var currentDate = new Date(date);
            var newdate = new Date(selecteddate);*/
            var Partt = partDropBox.getValue();
            var Shift = shiftText.getValue();
            var Factory = factoryText.getValue();
            var Customer = customerText.getValue();
            if (Partt.trim() == "Select") {
            	partDropBox.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "FG Part Name: ", "Please Select The FG Part Name");
                return false;
            }else if (!partDescriptionTextFlage) {
            	partDescriptionText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Product Description", "Product Description Can Not Be Morethan 50 Characters.");
                return false;
            }
            else if (quantityText.getValue()=="") {
            	
            	quantityText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } 
            else if (quantityText.getValue().length>6) {
            	
            	quantityText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Quantity", "This Field Can not Accept More Than 6 Digits");
                return false;
            } 
            else if (!plannedQtyFlag) {
            	
                quantityText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                return false;
            } /*else if (newdate < currentDate || newdate == currentDate) {
                mbox("ERROR", "ManufactureDate", "Invalid Manufacturing Date");
                return false;
            } else if (!datePickerFlage) {
                manufacturingDateText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Date", "Select Valid Date");
                return false;
            } else if (manufacturingDateText.getValue() == '') {
                manufacturingDateText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "ManufactureDate", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } */
            else if(!shiftFlage || Shift.trim()=="Select"){
            	shiftText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Shift", "Please Select The Shift");
                return false;
            } else if (!factoryFlage || Factory.trim() == "Select") {
            	factoryText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Factory Name ", "Please Select The Factory Name");
                return false;
            } else if (!customerFlage || Customer.trim() == "Select") {
            	customerText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Customer Name ", "Please Select The Customer Name");
                return false;
            }
            return true;
        }

        function orderDelete() {
            if (planOrderNumber != null && planOrderNumber != "") {
                var bmrData = {};
                var createJSONData = {};
                bmrData.PlanOrderNumber = planOrderNumber;
                bmrData.Cmd = 'Delete';
                
                
                
                
                bmrData.Product = partDropBox.getValue();
                bmrData.Semifinished = partSFGDropBox.getValue();
             
                bmrData.Quantity = quantityText.getValue();
                bmrData.createdDate =new Date(createdDate);
               
                bmrData.sessionUserId=sessionUserId;
                
                
                
                
                
                
                
                createJSONData.JSONEntityData = bmrData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreatePlanOrder.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        refreshBomItems();
                        serverResponse.setText(data);
                        loadParts();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) 
                        	serverResponse.setText(JSON.stringify(response.responseText));
                        else serverResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                serverResponse.setText("Please Select the Row to Delete");
            }
        }

        function validateModify() {
            if (planOrderNumber != null && planOrderNumber != "") {
                var viewData = {};
                viewData.EntityName = "WorkOrderApprovalHistory";
                viewData.Condition = [{
                    ColumnName: "PlannedOrderNumber.PlanOrderNumber",
                    Value: planOrderNumber,
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryService.xsjs",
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
                        console.log('response-->', data);
                        if (data.length > 0) {
                            partDropBox.setEnabled(false);
                            partSFGDropBox.setEnabled(false);
                            orderModify.setEnabled(false);
                            orderDelete.setEnabled(false);
                      
                        } else {
                           partDropBox.setEnabled(true);
                            partSFGDropBox.setEnabled(true);
                            orderModify.setEnabled(true);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	serverResponse.setText(JSON.stringify(response.responseText));
                        else serverResponse.setText("Invalid Service Name");
                    },
                });
            } else {
            	/*console.log("in validate modify");
                serverResponse.setText("Please Select the Row to Modify");*/
            }
        }

        function orderModify() {
            if (planOrderNumber != null && planOrderNumber != "") {
               // quantityText.fireChange();
                if (verifyInput()) {
                    var bmrData = {};
                    var createJSONData = {};
                    bmrData.PlanOrderNumber = planOrderNumber;
                    bmrData.Product = partDropBox.getValue();
                    bmrData.Semifinished = partSFGDropBox.getValue();
                    bmrData.Description = partDescriptionText.getValue();
                    bmrData.Quantity = quantityText.getValue();
                    //bmrData.ManufacturingDate =manufacturingDateText.getValue();
                    bmrData.Shift = shiftText.getValue();
                    bmrData.Factory = factoryText.getValue();
                    bmrData.Customer = customerText.getValue();
                    bmrData.Status = statusText.getValue();
                    bmrData.ProductType = partTypeText.getValue();
                    bmrData.Cmd = 'Modify';
                    createJSONData.JSONEntityData = bmrData;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName    = cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/CreatePlanOrder.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        async : false,
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            refreshBomItems();
                            serverResponse.setText(data);
                            partSFGDropBox.removeAllItems();
                            orderModify.setEnabled(false);
                            orderDelete.setEnabled(false);
                            partDropBox.setValue("Select");
                            partUomText.setText("");
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1)
                            	serverResponse.setText(JSON.stringify(response.responseText));
                            else serverResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    //serverResponse.setText("Please Enter All the fields");
                }
            } else {
            	console.log("in order modify");
                serverResponse.setText("Please Select the Row to Modify");
            }
        }

        function orderCreates() {
            var partDrop = partDropBox.getValue();
            if (partDrop != null && partDrop != "") {
                if (verifyInput()) {
                    planOrderNumber = null;
                    var bmrData = {};
                    var createJSONData = {};
                    bmrData.Product = partDropBox.getValue();
                    bmrData.Semifinished = partSFGDropBox.getValue();
                    bmrData.Description = partDescriptionText.getValue();
                    bmrData.Quantity = quantityText.getValue();
                    //bmrData.ManufacturingDate = manufacturingDateText.getValue();
                    console.log("date is..........." + bmrData.ManufacturingDate);
                    bmrData.Shift = shiftText.getValue();
                    bmrData.Factory = factoryText.getValue();
                    bmrData.Customer = customerText.getValue();
                    bmrData.Status = statusText.getValue();
                    bmrData.ProductType = partTypeText.getValue();
                    bmrData.Cmd = 'Create';
                    bmrData.CurrentTimezone = TIMEZONE;
                    createJSONData.JSONEntityData = bmrData;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName    = cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/CreatePlanOrder.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                        	refreshBomItems();
                        	serverResponse.setText(JSON.stringify(data));
                            Refresh();
                            partSFGDropBox.removeAllItems();
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1)
                            	serverResponse.setText(JSON.stringify(response.responseText));
                            else serverResponse.setText("Invalid Service Name");
                        },
                    });
                } /*else {
                    serverResponse.setText("Please Select the Row to Modify");
                }*/
            } else {
                serverResponse.setText("Please Select the Product Name");
            }
        }
     
        function ClearFields() {
            partSFGDropBox.setValue("");
            partTypeText.setValue("");
            partDescriptionText.setValue("");
            quantityText.setValue("");
           // manufacturingDateText.setValue("");
            shiftText.setValue("");
            factoryText.setValue("");
            customerText.setValue("");
        }

        function Refresh() {
            partDropBox.setValue("");
            partTypeText.setValue("");
            partDescriptionText.setValue("");
            quantityText.setValue("");
            //manufacturingDateText.setValue("");
            shiftText.setValue("");
            factoryText.setValue("");
            customerText.setValue("");
            partUomText.setText("");
            orderModify.setEnabled(false);
            orderDelete.setEnabled(false);
            partDropBox.setValueState(sap.ui.core.ValueState.None);
            partDescriptionText.setValueState(sap.ui.core.ValueState.None);
            quantityText.setValueState(sap.ui.core.ValueState.None);
            shiftText.setValueState(sap.ui.core.ValueState.None);
            factoryText.setValueState(sap.ui.core.ValueState.None);
            customerText.setValueState(sap.ui.core.ValueState.None);
           // serverResponse.setText("");
        }
        var partData = null;
        partDropBox.attachChange(function() {
        	 partDropBox.setValueState(sap.ui.core.ValueState.None);
             partDescriptionText.setValueState(sap.ui.core.ValueState.None);
             quantityText.setValueState(sap.ui.core.ValueState.None);
             shiftText.setValueState(sap.ui.core.ValueState.None);
             factoryText.setValueState(sap.ui.core.ValueState.None);
             customerText.setValueState(sap.ui.core.ValueState.None);
        	serverResponse.setText("");
        	orderModify.setEnabled(false);
            orderDelete.setEnabled(false);
        	if(selectedarray.length>0){
        		////////////////////////////////////////////////
        		
        		if (partDropBox.getValue() == "Select") {
                    partSFGDropBox.removeAllItems();
                   // ClearFields();
                } else{
                	orderModify.setEnabled(true);
                	loadData();
                }///////////////////////////////////////////////
        	}else{
        		
            if (partDropBox.getValue() == "Select") {
            	partSFGDropBox.removeAllItems();
                ClearFields();
                partUomText.setText('');
            } else {
            	orderCreate.setEnabled(true);
            	orderModify.setEnabled(false);
            	orderDelete.setEnabled(false);
            	refreshButton.setEnabled(true);
                ClearFields();
                loadData();
            }
        	}
        });
        function loadData(){
        	
        	

        partDropBox.setValueState(sap.ui.core.ValueState.None);
    	var part = partDropBox.getValue().split("__");
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "Part";
        oAttributeMapData_part.Condition = [{
                ColumnName: "PartName",
                Value: part[0],
            }, {
                ColumnName: "PartRevision",
                Value: parseInt(part[1]),
            }],
            oAttributeMapData_part.Projection = {
                PartDescription: true,
                PartType: true,
                UOM: true
            };
        oAttributeMapData_part.schemaName = schemaPackName;
        oAttributeMapData_part.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_part),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                if (data.length > 0) {
                    partTypeText.setValue(data[0].PartType);
                    partUomText.setText(data[0].UOM);
                } else {
                    partTypeText.setValue('');
                    partUomText.setText('');
                }
            }
        });
        var bomData = {};
        bomData.EntityName = "ConfigurationValues";
        bomData.Condition = [{
            ColumnName: "EntityName",
            Value: partDropBox.getValue(),
        }, {
            ColumnName: "ConfigurationName",
            Value: CONFIGURATION_NAME,
        }];
        bomData.Projection = {
            AttributeValues: true,
        };
        bomData.schemaName = schemaPackName;
        bomData.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(bomData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                if (data.length > 0) {
                    partSFGDropBox.removeAllItems();
                    var splitvalue = data[0].AttributeValues.split(";");
                    var finalsplit = splitvalue[0].split("__");
                    console.log("data", data);
                    var oMapData_part = {};
                    oMapData_part.EntityName = "BomItem";
                 
                    oMapData_part.Condition = [{
                        ColumnName: "BomKey.BomName",
                        Value: finalsplit[0],
                    }, {
                        ColumnName: "BomKey.BomRevision",
                        Value: parseInt(finalsplit[1]),
                    }];
                    oMapData_part.Match = {
                        PartKey: {
                            PartType: 'SEMI-FINISHED'
                        }
                    };
                    oMapData_part.schemaName = schemaPackName;
                    oMapData_part.cdsName    = cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(oMapData_part),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            if (data.length > 0) {
                                for (var i = 0; i < data.length; i++) {
                                    partSFGDropBox.removeAllItems();
                                    partSFGDropBox.addItem(new sap.ui.core.ListItem({
                                        text: data[i].PartKey.PartName + "__" + data[i].PartKey.PartRevision
                                    }));
                                }
                            } else {
                                partSFGDropBox.removeAllItems();
                            }
                        }
                    });
                   
                } else {
                    mbox("ERROR", "Part Not Available in Configuration", "Part was not configured in Configuration Tab(Part).");
                    orderCreate.setEnabled(false);
                   
                    loadParts();
                    partUomText.setText("");
                }
            }
        });
    
        
        	
        	
        	
        	
        }
        // Loading Parts
        loadParts();
     function loadParts(){
    	 partDropBox.removeAllItems();
    	 partDropBox.addItem(new sap.ui.core.ListItem({
             text: "Select"
         }));
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "Part";
        oAttributeMapData_part.Projection = {
            PartName: true,
            PartRevision: true
        };
        oAttributeMapData_part.Condition = [{
            ColumnName: "PartType",
            Value: "PRODUCT",
        }];
        oAttributeMapData_part.schemaName = schemaPackName;
        oAttributeMapData_part.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_part),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                if (data != "") {
                    partData = data;
                    for (var i = 0; i < data.length; i++) {
                        partDropBox.addItem(new sap.ui.core.ListItem({
                            text: data[i].PartName + "__" + data[i].PartRevision
                        }));
                    }
                    try {
                        partDropBox.fireChange();
                    } catch (e) {}
                } else {}
            }
        });
        }
        var factoryTemplate = new sap.ui.core.ListItem({
            text: "{factoryunitRows>FactoryName}"
        });
        var FactoryMapData = {};
        FactoryMapData.EntityName = "Factory";
        FactoryMapData.Projection = {
            FactoryName: true
        };
        FactoryMapData.OrderBy = [{
            ColumnName: "FactoryName",
            Desc: false
        }];
        factoryComboModel = new sap.ui.model.json.JSONModel();
        FactoryMapData.schemaName = schemaPackName;
        FactoryMapData.cdsName    = cdsName;

        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(FactoryMapData),
            dataType: "json",
            /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
            success: function(data) {
                if (data.length > 0) {
                    //code 
                    var obj = {};
                    obj.FactoryName = "Select";
                    data.splice(0, 0, obj);
                    console.log("data issssss" + data.join());
                    factoryComboModel.setData({
                        factoryunitRows: data
                    });
                    sap.ui.getCore().setModel(factoryComboModel, "factoryunitRows");
                    factoryText.bindItems("factoryunitRows>/factoryunitRows", factoryTemplate);
                }
            }
        });
        var shiftTemplate = new sap.ui.core.ListItem({
            text: "{shiftunitRows>ShiftName}"
        });
        var shiftMapData = {};
        shiftMapData.EntityName = "Shift";
        shiftMapData.Projection = {
            ShiftName: true
        };
        shiftMapData.OrderBy = [{
            ColumnName: "ShiftName",
            Desc: false
        }];
        shiftComboModel = new sap.ui.model.json.JSONModel();
        shiftMapData.schemaName = schemaPackName;
        shiftMapData.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(shiftMapData),
            dataType: "json",
            /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
            success: function(data) {
                if (data.length > 0) {
                    //code 
                    var obj = {};
                    obj.ShiftName = "Select";
                    data.splice(0, 0, obj);
                    console.log("data issssss" + data.join());
                    shiftComboModel.setData({
                        shiftunitRows: data
                    });
                    sap.ui.getCore().setModel(shiftComboModel, "shiftunitRows");
                    shiftText.bindItems("shiftunitRows>/shiftunitRows", shiftTemplate);
                }
            }
        });
        var customerTemplate = new sap.ui.core.ListItem({
            text: "{customerunitRows>CustomerName}"
        });
        var customerMapData = {};
        customerMapData.EntityName = "Customer";
        customerMapData.Projection = {
            CustomerName: true
        };
        customerMapData.OrderBy = [{
            ColumnName: "CustomerName",
            Desc: false
        }];
        customerComboModel = new sap.ui.model.json.JSONModel();
        customerMapData.schemaName = schemaPackName;
        customerMapData.cdsName    = cdsName; 
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(customerMapData),
            dataType: "json",
            /*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/
            success: function(data) {
                if (data.length > 0) {
                    var obj = {};
                    obj.CustomerName = "Select";
                    data.splice(0, 0, obj);
                    console.log("data issssss" + data.join());
                    customerComboModel.setData({
                        customerunitRows: data
                    });
                    sap.ui.getCore().setModel(customerComboModel, "customerunitRows");
                    customerText.bindItems("customerunitRows>/customerunitRows", customerTemplate);
                }
            }
        });
        var bomItemCols = {
            "cols": [{
                "ColumnName": "PlanOrder Number",
                "BindingAttribute": "PlanOrderNumber",
                "width": "120px"
            }, {
                "ColumnName": "FG Part Name",
                "BindingAttribute": "Product/PartName",
                "width": "100px"
            }, {
                "ColumnName": "FG Part Revision",
                "BindingAttribute": "Product/PartRevision",
                "width": "120px"
            }, {
                "ColumnName": "SFG Part Name",
                "BindingAttribute": "SemiFinishedPart/PartName",
                "width": "100px"
            }, {
                "ColumnName": "SFG Part Revision",
                "BindingAttribute": "SemiFinishedPart/PartRevision",
                "width": "120px"
            }, {
                "ColumnName": "Description",
                "BindingAttribute": "Description",
                "width": "100px"
            }, {
                "ColumnName": "Quantity",
                "BindingAttribute": "Quantity",
                "width": "100px"
            }, {
                "ColumnName": "Created Date",
                "BindingAttribute": "ManufacturingDate",
                "width": "130px"
            }, {
                "ColumnName": "Shift",
                "BindingAttribute": "Shift",
                "width": "100px"
            }, {
                "ColumnName": "Factory Name",
                "BindingAttribute": "FactoryKey/FactoryName",
                "width": "100px"
            }, {
                "ColumnName": "Customer Name",
                "BindingAttribute": "CustomerKey/CustomerName",
                "width": "100px"
            }, {
                "ColumnName": "Address Type",
                "BindingAttribute": "CustomerKey/AddressType",
                "width": "100px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "100px"
            }]
          
        };
        var consumptionoModel = new sap.ui.model.json.JSONModel();
        bomconsumptionPlanTable.attachRowSelect(function(event) {
        	 partDropBox.setValueState(sap.ui.core.ValueState.None);
             partDescriptionText.setValueState(sap.ui.core.ValueState.None);
             quantityText.setValueState(sap.ui.core.ValueState.None);
             shiftText.setValueState(sap.ui.core.ValueState.None);
             factoryText.setValueState(sap.ui.core.ValueState.None);
             customerText.setValueState(sap.ui.core.ValueState.None);
            orderCreate.setEnabled(false);
            orderModify.setEnabled(true);
        	orderDelete.setEnabled(true);
        	refreshButton.setEnabled(true);
        	serverResponse.setText("");
        	console.log("whether selected or not",bomconsumptionPlanTable.getSelectedIndices());
        	console.log("length isss",bomconsumptionPlanTable.getSelectedIndices().length);
        	selectedarray=bomconsumptionPlanTable.getSelectedIndices();
        	var selectedRowIndex = event.getParameter("rowContext");
            if (selectedRowIndex != -1) {
            	partTypeText.setValue(consumptionoModel.getProperty("Product/PartType", selectedRowIndex));
                partDropBox.setValue(consumptionoModel.getProperty("Product/PartName", selectedRowIndex) + "__" + consumptionoModel.getProperty("Product/PartRevision", selectedRowIndex));
                partUomText.setText(consumptionoModel.getProperty("Product/UOM", selectedRowIndex));
                partSFGDropBox.removeAllItems();
                var SemifinishedPart = consumptionoModel.getProperty("SemiFinishedPart/PartName", selectedRowIndex);
                var PartRevision = consumptionoModel.getProperty("SemiFinishedPart/PartRevision", selectedRowIndex);
                var SFG = SemifinishedPart + "__" + PartRevision;
                partSFGDropBox.addItem(new sap.ui.core.ListItem({
                    text: SFG
                }))
                quantityText.setValue(consumptionoModel.getProperty("Quantity", selectedRowIndex));
                //manufacturingDateText.setValue(consumptionoModel.getProperty("ManufacturingDate", selectedRowIndex));
                createdDate=consumptionoModel.getProperty("ManufacturingDate", selectedRowIndex)
                shiftText.setValue(consumptionoModel.getProperty("Shift", selectedRowIndex));
                factoryText.setValue(consumptionoModel.getProperty("FactoryKey/FactoryName", selectedRowIndex));
                customerText.setValue(consumptionoModel.getProperty("CustomerKey/CustomerName", selectedRowIndex));
                partDescriptionText.setValue(consumptionoModel.getProperty("Description", selectedRowIndex));
                planOrderNumber = consumptionoModel.getProperty("PlanOrderNumber", selectedRowIndex);
                validateModify();
            } else {
                planOrderNumber = null;
            }
        });

        function refreshBomItems() {
            bomconsumptionPlanTable.unbindAggregation();
            bomconsumptionPlanTable.clearSelection();
            var viewData = {};
            viewData.TimeZone = [{
                ColumnName: "ManufacturingDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.OrderBy = [{
                ColumnName: "PlanOrderNumber",
                Desc: true
            }];
            viewData.EntityName = "PlanOrder";
            viewData.Projection = {
                PlanOrderNumber: true,
                Description: true,
                Quantity: true,
                ManufacturingDate: true,
                Shift: true,
                Status: true,
                Product: {
                    PartName: true,
                    PartRevision: true,
                    PartType: true,
                    UOM: true
                },
                SemiFinishedPart: {
                    PartName: true,
                    PartRevision: true
                },
                CustomerKey: {
                    CustomerName: true,
                    AddressType: true
                },
                FactoryKey: {
                    FactoryName: true
                }
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(Data) {
                    consumptionoModel.setData({
                        rows: Data,
                        bomItemCols: bomItemCols
                    });
                    bomconsumptionPlanTable.setModel(consumptionoModel);
                    bomconsumptionPlanTable.bindAggregation("columns", "/bomItemCols/cols", function(sId, oContext) {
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
                    bomconsumptionPlanTable.bindRows("/rows");
                }
            });
        }
        var refreshButton = new sap.ui.commons.Button({
            text: "Refresh",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
            	serverResponse.setText("");
            	partDropBox.setEnabled(true)
                partSFGDropBox.setEnabled(true);
                orderModify.setEnabled(false);
                orderDelete.setEnabled(false);
                refreshBomItems();
                Refresh();
                partSFGDropBox.removeAllItems();
                orderCreate.setEnabled(false);
            }
        });

        function validationInputField() {
            if (itemNameTF.getValue().length > ValidationLimits.ATA_166_SAVE_AS_ITEM_LENGTH) {
                mbox("ERROR", "Item Name", ValidationMessages.ATA_0091_SAVE_AS_ITEM_ERROR);
                return false;
            }
            return true;
        }
        //******************************Save As ends Here*************************************//
        refreshBomItems();
        
        var consumptionPlanMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var wcEqMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        layout.createRow(partLabel, partDropBox);
        layout.createRow(partSFGLabel, partSFGDropBox);
        layout.createRow(partTypeLbl, partTypeText);
        layout.createRow(partDescriptionLbl, partDescriptionText);
        layout.createRow(quantityLbl, quantityText, partUomText);
        //layout.createRow(manufacturingDateLbl, manufacturingDateText);
        layout.createRow(shiftLbl, shiftText);
        layout.createRow(factoryLbl, factoryText);
        layout.createRow(customerLbl, customerText);
        layout.createRow(orderCreate, orderModify, orderDelete, refreshButton);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(serverResponse);
        layout.createRow(serverResponseMLC);
        consumptionPlanMLC.addContent(bomconsumptionPlanTable);
        consumptionPlanMLC.setColSpan(8);
        layout.createRow(consumptionPlanMLC);
        
        return layout;
    }
});