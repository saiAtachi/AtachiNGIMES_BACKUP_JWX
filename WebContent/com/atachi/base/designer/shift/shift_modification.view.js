sap.ui.jsview("com.atachi.base.designer.shift.shift_modification", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.shift.shift_modification";
    		},
    createContent: function(oController) {
		        var shiftNameCombo 		= null;
		        var shiftNameComboLebel = null;
		        var shiftDescLabel 		= null;
		        var shiftDescTF 		= null;
		        var shiftStartTimeLabel = null;
		        var shiftStartTimeTF 	= null;
		        var shiftEndTimeLabel	= null;
		        var shiftEndTimeTF 		= null;
		        var createShiftButton 	= null;
		        var deleteShiftButton 	= null;
		        
		        shiftNameFlag 	= true;
		        shiftDescTFFlag = true;
		        createShiftComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != 'Shift') {
		            shiftNameValue = objectKeyGlobal;
		            shiftNameCombo.setValue(shiftNameValue);
		            try {
		                shiftNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                ShiftName: objectKeyGlobal
		            };
		        }
		        
		        function createShiftComponents() {
		            shiftNameCombo = new sap.ui.commons.ComboBox({
		                change: function() {
		                    shiftNameFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') 
		                    	mbox("ERROR", "Shift Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_140_FCTY_FACTORYNAME_MAX_LENGTH) 
		                    	mbox("ERROR", "Shift Name", ValidationMessages.ATA_0113_SHIFNAME_LEVEL_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
		                    	mbox("ERROR", "Shift Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else if (currentValue.charAt("0") == " ")
		                    	mbox("ERROR", "Shift Name", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        shiftNameFlag = true;
		                    }
		                    AttributeSetView = sap.ui.view({
		                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
		                        type: sap.ui.core.mvc.ViewType.JS
		                    });
		                    AttributeSetPanel.removeAllContent();
		                    AttributeSetPanel.addContent(AttributeSetView);
		                }
		            });
		            shiftNameCombo.setPlaceholder("Enter Shift Name");
		            shiftNameCombo.setTooltip("This field should be Alphabet or Numeric");
		            shiftNameCombo.setEditable(true);
		            
		            shiftNameComboTemplate = new sap.ui.core.ListItem({
		                text: "{distinctShift>ShiftName}"
		            });
		            
		            shiftNameComboLebel = new sap.ui.commons.Label({
		                text: "Shift Name:",
		                required: true,
		                labelFor: "shiftNameCombo"
		            });
		            
		            shiftDescLabel = new sap.ui.commons.Label({
		                text: "Shift Desc:",
		                labelFor: "shiftDescTF"
		            });
		            
		            // creating text field for shift description.
		            shiftDescTF = new sap.ui.commons.TextField({
		                change: function() {
		                    shiftDescTFFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_141_FCTY_FACTORYDESC_MAX_LENGTH)
		                    	mbox("ERROR", "Shift Description", ValidationMessages.ATA_0052_FCTYDESC_LEVEL_LENGTH_MAX_ERROR);
		                    else if (currentValue.charAt("0") == " ")
		                    	mbox("ERROR", "Shift Description", ValidationMessages.ATA_0016_EMPTY);
		                   
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        shiftDescTFFlag = true;
		                    }
		                }
		            });
		            
		            shiftDescTF.setPlaceholder("Enter Shift Description");
		            shiftDescTF.setTooltip("This field should be Alphabet or Numeric");
		            shiftStartTimeLabel = new sap.ui.commons.Label({
		                text	: "Shift StartTime:",
		                labelFor: "shiftStartTimeTF"
		            });
		            
		            shiftStartTimeTF = new sap.m.DateTimeInput({
		                type: sap.m.DateTimeInputType.Time
		            });
		            
		            shiftEndTimeLabel = new sap.ui.commons.Label({
		                text: "Shift EndTime:",
		                labelFor: "shiftEndTimeTF"
		            });
		            
		            shiftEndTimeTF = new sap.m.DateTimeInput({
		                type: sap.m.DateTimeInputType.Time
		            });
		            
		           
		            createShiftButton = new sap.ui.commons.Button({
		                text	: "Add / Modify Shift",
		                style	: sap.ui.commons.ButtonStyle.Accept,
		                press	: createShift
		            });
		            
		            deleteShiftButton = new sap.ui.commons.Button({
		                text: "Remove Shift",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: deleteShift
		            });
		            
		            shiftNameCombo.attachChange(function() {
		                selectedShiftName = shiftNameCombo.getValue();
		                singleShiftModel  = new sap.ui.model.json.JSONModel();
		                var oAttributeMapData = {};
		                oAttributeMapData.EntityName = "Shift";
		                oAttributeMapData.Condition = [{
		                    ColumnName: "ShiftName",
		                    Value: selectedShiftName
		                }];
		                oAttributeMapData.schemaName = schemaPackName;
		                oAttributeMapData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(oAttributeMapData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(data) {
			                        if (data.length > 0) {
			                            singleShiftModel.setData({
			                                shiftValues: data[0]
			                            });
			                        } else {
			                            singleShiftModel.setData({
			                                shiftValues: {}
			                            });
			                        }
			                        console.log('singleShiftModel-' + singleShiftModel.getJSON());
			                        sap.ui.getCore().setModel(singleShiftModel, "SingleShiftModel");
			                        shiftDescTF.bindValue("SingleShiftModel>/shiftValues/ShiftDescription");
			                        shiftStartTimeTF.bindValue("SingleShiftModel>/shiftValues/StartTime");
			                        shiftEndTimeTF.bindValue("SingleShiftModel>/shiftValues/EndTime");
			                    },
			                    error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) 
			                        	ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            });
		            ServerResponse = new sap.ui.commons.TextView({
		                design: sap.ui.commons.TextViewDesign.H5
		            });
		        }
		        
		        function verifyInputField() {
		            if (!shiftNameFlag || shiftNameCombo.getValue() == '') {
		                shiftNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Shift Name", ValidationMessages.ATA_0016_EMPTY);
		                return false;
		            } else if (!shiftDescTFFlag) {
		                shiftDescTF.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            }
		            return true;
		        }
		        
		        function createShift() {
		            var createJSONData = {};
		            var data 		   = {};
		            var shiftName 	   = shiftNameCombo.getValue().trim();
		            objectKeyGlobal    = shiftName;
		            if (verifyInputField()) {
		                data.ShiftName        = shiftName;
		                data.ShiftDescription = shiftDescTF.getValue();
		                data.StartTime 		  = shiftStartTimeTF.getValue();
		                data.EndTime 		  = shiftEndTimeTF.getValue();
		                
		                createJSONData.EntityName 		= "Shift";
		                createJSONData.SessionUser 		= sessionUserId;
		                createJSONData.JSONEntityData 	= data;
		                createJSONData.KeyData = {
		                    ShiftName: shiftName
		                };
		                createJSONData.schemaName = schemaPackName;
		                createJSONData.cdsName    = cdsName;

		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(createJSONData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function(response) {
			                        console.log("Result==>", response);
			                        ServerResponse.setText(response);
			                        refreshShift();
			                    },
			                    error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) 
			                        	ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            } else {
		                ServerResponse.setText("Please correct the input fields.");
		            }
		        }
		        
		        function deleteShift() {
		            var deleteJSONData 			= {};
		            var shiftName 				= shiftNameCombo.getValue();
		            objectKeyGlobal 			= shiftName;
		            deleteJSONData.EntityName 	= "Shift";
		            deleteJSONData.SessionUser 	= sessionUserId;
		            deleteJSONData.KeyData = {
		                ShiftName: shiftName
		            };
		            deleteJSONData.schemaName = schemaPackName;
		            deleteJSONData.cdsName    = cdsName;
		            
		            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(deleteJSONData),
			                dataType	: "json",
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(response) {
			                    console.log("Result==>", response);
			                    ServerResponse.setText(JSON.stringify(response));
			                    shiftDescTF.setValue("");
			                    refreshShift();
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        function refreshShift() {
		            var viewData 		= {};
		            viewData.EntityName = "Shift";
		            viewData.Projection = {
		                ShiftName: true
		            };
		            viewData.OrderBy = [{
		                ColumnName: "ShiftName",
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
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(response) {
			                    var shiftModel = new sap.ui.model.json.JSONModel();
			                    console.log("Result==>", response);
			                    shiftModel.setData({
			                        shiftRows: response
			                    });
			                    sap.ui.getCore().setModel(shiftModel, "shiftModel");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        function setLayouts() {
		            shiftModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed	: true,
		                width		: '680px',
		                columns		: 5,
		                widths		: ['160px', '160px', '150px', '150px', '50px']
		            });
		            
		            shiftModificationLayout.createRow(shiftNameComboLebel, shiftNameCombo);
		            shiftModificationLayout.createRow(shiftDescLabel, shiftDescTF);
		            shiftModificationLayout.createRow(shiftStartTimeLabel, shiftStartTimeTF);
		            shiftModificationLayout.createRow(shiftEndTimeLabel, shiftEndTimeTF);
		            shiftStartTimeLabel
		            shiftModificationLayout.createRow(createShiftButton, deleteShiftButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            shiftModificationLayout.createRow(serverResponseMLC);
		        }
		        return shiftModificationLayout;
    }
});