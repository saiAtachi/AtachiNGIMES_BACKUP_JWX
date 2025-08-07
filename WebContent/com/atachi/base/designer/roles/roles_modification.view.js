sap.ui.jsview("com.atachi.base.designer.roles.roles_modification", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.roles.roles_modification";
    		},
      createContent: function(oController) {
		        var rolesNameCombo 			= null;
		        var rolesNameComboLebel 	= null;
		        var rolesDescLabel 			= null;
		        var rolesDescTF 			= null;
		        var createRolesButton 		= null;
		        var deleteRolesButton 		= null;
		        rolesNameFlag 				= true;
		        rolesDescTFFlag 			= true;
		        
		        createRolesComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != 'Roles') {
		            rolesNameValue = objectKeyGlobal;
		            rolesNameCombo.setValue(rolesNameValue);
		            try {
		                rolesNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                RolesName: objectKeyGlobal
		            };
		        }
		        
		        function createRolesComponents() {
		            rolesNameCombo = new sap.ui.commons.ComboBox({
		                change: function() {
		                    rolesNameFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') 
		                    	mbox("ERROR", "Roles Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH)
		                    	mbox("ERROR", "Roles Name", ValidationMessages.ATA_0110_ROLSNAME_LEVEL_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
		                    	mbox("ERROR", "Roles Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else if (currentValue.charAt("0") == " ") 
		                    	mbox("ERROR", "Roles Name", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ServerResponse.setText("");
		                        rolesNameFlag = true;
		                    }
		                    AttributeSetView = sap.ui.view({
		                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
		                        type: sap.ui.core.mvc.ViewType.JS
		                    });
		                    AttributeSetPanel.removeAllContent();
		                    AttributeSetPanel.addContent(AttributeSetView);
		                }
		            });
		            rolesNameCombo.setPlaceholder("Enter Roles Name");
		            rolesNameCombo.setTooltip("This field should be Alphabet");
		            rolesNameCombo.setEditable(true);
		            rolesNameComboTemplate = new sap.ui.core.ListItem({
		                text: "{distinctRoles>RolesName}"
		            });
		            
		            rolesNameComboLebel = new sap.ui.commons.Label({
		                text: "Roles Name:",
		                required: true,
		                labelFor: "rolesNameCombo"
		            });
		            
		            rolesDescLabel = new sap.ui.commons.Label({
		                text: "Roles Desc:",
		                labelFor: "rolesDescTF"
		            });
		            
		            rolesDescTF = new sap.ui.commons.TextField({
		                change: function() {
		                    rolesDescTFFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH)
		                    	mbox("ERROR", "Roles Description", ValidationMessages.ATA_0085_ROLESDESC_LENGTH_MAX_ERROR);
		                    else if (currentValue.charAt("0") == " ")
		                    	mbox("ERROR", "Roles Description", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        rolesDescTFFlag = true;
		                    }
		                }
		            });
		            rolesDescTF.setPlaceholder("Enter Roles Description");
		            rolesDescTF.setTooltip("This field must be Alpha Numeric");
		            
		            createRolesButton = new sap.ui.commons.Button({
		                text		: "Add / Modify Roles",
		                style		: sap.ui.commons.ButtonStyle.Accept,
		                press		: createRoles
		            });
		            
		            deleteRolesButton = new sap.ui.commons.Button({
		                text	: "Remove Roles",
		                style	: sap.ui.commons.ButtonStyle.Accept,
		                press	: deleteRoles
		            });
		            
		            rolesNameCombo.attachChange(function() {
		                selectedRolesName 				= rolesNameCombo.getValue();
		                singleRolesModel 				= new sap.ui.model.json.JSONModel();
		                var oAttributeMapData 			= {};
		                oAttributeMapData.EntityName 	= "Roles";
		                oAttributeMapData.Condition 	= [{
		                    ColumnName: "RolesName",
		                    Value: selectedRolesName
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
			                            singleRolesModel.setData({
			                                rolesValues: data[0]
			                            });
			                            console.log('singleRolesModel-' + singleRolesModel.getJSON());
			                            sap.ui.getCore().setModel(singleRolesModel, "singleRolesModel");
			                            rolesDescTF.bindValue("singleRolesModel>/rolesValues/RolesDescription");
			                        } else {
			                            rolesDescTF.setValue("");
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
		            if (!rolesNameFlag || rolesNameCombo.getValue() == '') {
		                rolesNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Roles Name", ValidationMessages.ATA_0016_EMPTY);
		                return false;
		            } else if (!rolesDescTFFlag) {
		                rolesDescTF.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            }
		            return true;
		        }
		        
		        function createRoles() {
		            var createJSONData 	= {};
		            var data 			= {};
		            var rolesName 		= rolesNameCombo.getValue().trim();
		            objectKeyGlobal 	= rolesName;
		            if (verifyInputField()) {
		                data.RolesName = rolesName;
		                data.RolesDescription = rolesDescTF.getValue();
		                createJSONData.EntityName = "Roles";
		                createJSONData.SessionUser = sessionUserId;
		                createJSONData.JSONEntityData = data;
		                createJSONData.KeyData = {
		                    RolesName: rolesName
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
			                        refreshRoles();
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
		        
		        function deleteRoles() {
		            var deleteJSONData 			= {};
		            var rolesName 				= rolesNameCombo.getValue();
		            objectKeyGlobal 			= rolesName;
		            deleteJSONData.EntityName 	= "Roles";
		            deleteJSONData.SessionUser 	= sessionUserId;
		            deleteJSONData.KeyData 		= {
		                RolesName: rolesName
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
			                    refreshRoles();
			                    rolesNameCombo.setValue("");
			                    rolesDescTF.setValue("");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        function refreshRoles() {
		            var viewData 		= {};
		            viewData.EntityName = "Roles";
		            viewData.Projection = {
		                RolesName: true
		            };
		            viewData.OrderBy = [{
		                ColumnName: "RolesName",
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
			                    var rolesModel = new sap.ui.model.json.JSONModel();
			                    rolesModel.setData({
			                        rolesRows: response
			                    });
			                    sap.ui.getCore().setModel(rolesModel, "rolesModel");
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
		            rolesModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed		: true,
		                width			: '680px',
		                columns			: 5,
		                widths			: ['160px', '160px', '150px', '150px', '50px']
		            });
		            
		            rolesModificationLayout.createRow(rolesNameComboLebel, rolesNameCombo);
		            rolesModificationLayout.createRow(rolesDescLabel, rolesDescTF);
		            rolesModificationLayout.createRow(createRolesButton, deleteRolesButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            rolesModificationLayout.createRow(serverResponseMLC);
		        }
		           return rolesModificationLayout;
       }
});