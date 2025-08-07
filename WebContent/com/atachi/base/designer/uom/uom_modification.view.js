sap.ui.jsview("com.atachi.base.designer.uom.uom_modification", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.uom.uom_modification";
    		},
      createContent: function(oController) {
		        var uomNameCombo 		= null;
		        var uomNameComboLabel 	= null;
		        var uomDescLabel	 	= null;
		        var uomDescTF 			= null;
		        var uomMeasurementLabel = null;
		        var uomMeasurementCombo = null;
		        var createUOMButton 	= null;
		        var deleteUOMButton 	= null;
		        uomNameFlag 			= true;
		        uomDescTFFlag 			= true;
		        uomMeasurementComboFlag = true;
		        createUOMComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != 'UOM') {
		            uomNameValue = objectKeyGlobal;
		            uomNameCombo.setValue(uomNameValue);
		            try {
		                uomNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                UOMName: objectKeyGlobal
		            };
		        }
		        
		        function createUOMComponents() {
		            uomNameCombo = new sap.ui.commons.ComboBox({
		                change: function() {
		                    uomNameFlag 		= false;
		                    var currentValue 	= this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') 
		                    	mbox("ERROR", "UOM Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_158_UOM_NAME_MAX_LENGTH) 
		                    	mbox("ERROR", "UOM Name", ValidationMessages.ATA_0072_UOM_NAME_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
		                    	mbox("ERROR", "UOM Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else if (currentValue.charAt("0") == "") 
		                    	mbox("ERROR", "UOM Name", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ServerResponse.setText("");
		                        uomNameFlag = true;
		                    }
		                    AttributeSetView = sap.ui.view({
		                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
		                        type: sap.ui.core.mvc.ViewType.JS
		                    });
		                    AttributeSetPanel.removeAllContent();
		                    AttributeSetPanel.addContent(AttributeSetView);
		                }
		            });
		            uomNameCombo.setPlaceholder("Enter UOM Name");
		            uomNameCombo.setTooltip("This field should be Alphabet");
		            uomNameCombo.setEditable(true);
		            
		            uomNameComboTemplate = new sap.ui.core.ListItem({
		                text: "{distinctUOM>UOMName}"
		            });
		            
		            uomNameComboLabel = new sap.ui.commons.Label({
		                text: "UOM Name:",
		                required: true,
		                labelFor: "uomNameCombo"
		            });
		            
		            uomMeasurementLabel = new sap.ui.commons.Label({
		                text	: "Measurement:",
		                labelFor: "uomMeasurementCombo"
		            });
		            uomMeasurementCombo = new sap.ui.commons.DropdownBox({
		                items: [
		                    new sap.ui.core.ListItem({
		                        text: "Select"
		                    }),
		                    new sap.ui.core.ListItem({
		                        text: "KG"
		                    }),
		                    new sap.ui.core.ListItem({
		                        text: "LITRE"
		                    }),
		                    new sap.ui.core.ListItem({
		                        text: "MG"
		                    }),
		                    new sap.ui.core.ListItem({
		                        text: "NOS"
		                    }),
		                    new sap.ui.core.ListItem({
		                        text: "GM"
		                    })
		                ],
		                change: function() {
		                    uomMeasurementComboFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) 
		                    	mbox("ERROR", "Measurement", ValidationMessages.ATA_0010_ALPHABETS);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        uomMeasurementComboFlag = true;
		                    }
		                }
		            });
		            uomMeasurementCombo.setPlaceholder("Enter Measurement");
		            uomMeasurementCombo.setTooltip("This field must be Alphabet");
		            
		            uomDescLabel = new sap.ui.commons.Label({
		                text: "UOM Desc:",
		                labelFor: "uomDescTF"
		            });
		            
		            uomDescTF = new sap.ui.commons.TextField({
		                change: function() {
		                    uomDescTFFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_159_UOM_DESC_MAX_LENGTH) 
		                    	mbox("ERROR", "UOM Description", ValidationMessages.ATA_0073_UOM_DESC_MAX_ERROR);
		                    else if (currentValue.charAt("0") == " ") 
		                    	mbox("ERROR", "UOM Description", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        uomDescTFFlag = true;
		                    }
		                }
		            });
		            uomDescTF.setPlaceholder("Enter UOM Description");
		            uomDescTF.setTooltip("This field must be Alphabet");
		       
		            createUOMButton = new sap.ui.commons.Button({
		                text: "Add / Modify UOM",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press : createUOM
		            });
		            
		            deleteUOMButton = new sap.ui.commons.Button({
		                text: "Remove UOM",
		                style: sap.ui.commons.ButtonStyle.Accept,
		                press: deleteUOM
		            });
		            
		            // this function is use to load data into uom name combo box.
		            uomNameCombo.attachChange(function() {
		                selectedUOMName = uomNameCombo.getValue();
		                console.log("selectedCombo-" + selectedUOMName);
		                singleUOMModel = new sap.ui.model.json.JSONModel();
		                var oAttributeMapData = {};
		                oAttributeMapData.EntityName = "UOM";
		                oAttributeMapData.Condition = [{
		                    ColumnName: "UOMName",
		                    Value: selectedUOMName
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
			                        if (data != "") {
			                            singleUOMModel.setData({
			                                onSelectComb: data[0]
			                            });
			                            sap.ui.getCore().setModel(singleUOMModel, "onComboRows");
			                            uomDescTF.bindValue("onComboRows>/onSelectComb/UOMDescription");
			                            uomMeasurementCombo.bindValue("onComboRows>/onSelectComb/Measurement");
			                        } else {
			                            uomDescTF.setValue("");
			                            uomMeasurementCombo.setValue("Select");
			                        }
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
		            if (!uomNameFlag || uomNameCombo.getValue() == '') {
		                uomNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "UOM Name", ValidationMessages.ATA_0016_EMPTY);
		                return false;
		            } else if (uomMeasurementCombo.getValue()=="Select"){
		            	uomMeasurementCombo.setValueState(sap.ui.core.ValueState.Error);
                        mbox("ERROR", "Measurement ", "Please Select The Measurement");
                        return false;
		            } else if (!uomDescTFFlag) {
		                uomDescTF.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            } else if (!uomMeasurementComboFlag) {
		                uomMeasurementCombo.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            }
		            return true;
		        }
		        
		        function createUOM() {
		            var createJSONData 	= {};
		            var data 			= {};
		            var uomName = uomNameCombo.getValue().trim();
		            objectKeyGlobal = uomName;
		            if (verifyInputField()) {
		                data.UOMName = uomName;
		                data.UOMDescription = uomDescTF.getValue();
		                data.Measurement = uomMeasurementCombo.getValue();
		                createJSONData.EntityName = "UOM";
		                createJSONData.SessionUser = sessionUserId;
		                createJSONData.JSONEntityData = data;
		                createJSONData.KeyData = {
		                    UOMName: uomName
		                };
		                ENTITY_BASED_KEY = createJSONData.KeyData;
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
			                        ServerResponse.setText(JSON.stringify(response));
			                        refreshUOMNode();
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
		        
		        function deleteUOM() {
		            var deleteJSONData = {};
		            var uomName = uomNameCombo.getValue();
		            objectKeyGlobal = uomName;
		            deleteJSONData.EntityName = "UOM";
		            deleteJSONData.SessionUser = sessionUserId;
		            deleteJSONData.KeyData = {
		                UOMName: uomName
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
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(response) {
			                    console.log("Result==>", response);
			                    ServerResponse.setText(JSON.stringify(response));
			                    refreshUOMNode();
			                    uomDescTF.setValue("");
			                    uomMeasurementCombo.setValue("");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        function refreshUOMNode() {
		            var viewData 		= {};
		            viewData.EntityName = "UOM";
		            viewData.Projection = {
		                UOMName: true
		            };
		            viewData.OrderBy = [{
		                ColumnName: "UOMName",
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
			                    console.log("Result==>", response);
			                    var uomModel = new sap.ui.model.json.JSONModel();
			                    uomModel.setData({
			                        uomRows: response
			                    });
			                    sap.ui.getCore().setModel(uomModel, "uomModel");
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
		            uomModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed	: true,
		                width		: '680px',
		                columns		: 5,
		                widths		: ['200px', '200px', '150px', '110px', '10px']
		            });
		            uomModificationLayout.createRow(uomNameComboLabel, uomNameCombo);
		            uomModificationLayout.createRow(uomDescLabel, uomDescTF);
		            uomModificationLayout.createRow(uomMeasurementLabel, uomMeasurementCombo);
		            uomModificationLayout.createRow(createUOMButton, deleteUOMButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            uomModificationLayout.createRow(serverResponseMLC);
		        }
		        return uomModificationLayout;
       }
 });