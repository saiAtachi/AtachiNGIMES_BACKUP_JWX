sap.ui.jsview("com.atachi.base.designer.rule.rule_modification", {
    			getControllerName: function() {
    				return "com.atachi.base.designer.rule.rule_modification";
    			},
      createContent: function(oController) {
		        var ruleNameCombo 		= null;
		        var ruleNameComboLabel 	= null;
		        var ruleTypeLabel 		= null;
		        var ruleTypeCombo 		= null;
		        var ruleSourceLabel 	= null;
		        var ruleSourceCombo 	= null;
		        var ruleCategoryLabel 	= null;
		        var ruleCategoryCombo 	= null;
		        var ruleValueLabel 		= null;
		        var ruleValueTF 		= null;
		        var ruleDescLabel 		= null;
		        var ruleDescTF 			= null;
		        var createRuleButton 	= null;
		        var deleteRuleButton 	= null;
		        
		        ruleNameFlag 			= true;
		        ruleDescTFFlag 			= true;
		        ruleTypeComboFlag 		= true;
		        ruleSourceComboFlag 	= true;
		        ruleCategoryComboFlag   = true;
		        ruleValueTFFlag = true;
		        createRuleComponents();
		        setLayouts();
		        
		        if (objectKeyGlobal != 'Rule') {
		            ruleNameValue = objectKeyGlobal;
		            ruleNameCombo.setValue(ruleNameValue);
		            try {
		                ruleNameCombo.fireChange();
		            } catch (exception) {
		                console.log("Ignore this Message=" + exception.message);
		            }
		            ENTITY_BASED_KEY = {
		                RuleName: objectKeyGlobal
		            };
		        }
		        
		        function createRuleComponents() {
		            ruleNameCombo = new sap.ui.commons.ComboBox({
		                change: function() {
		                    ruleNameFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue == '') 
		                    	mbox("ERROR", "Rule Name", ValidationMessages.ATA_0016_EMPTY);
		                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) 
		                    	mbox("ERROR", "Rule Name", ValidationMessages.ATA_0111_RULENAME_LEVEL_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
		                    	mbox("ERROR", "Rule Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
		                    else if (currentValue.charAt("0") == " ") 
		                    	mbox("ERROR", "Rule Name", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ruleNameFlag = true;
		                    }
		                    AttributeSetView = sap.ui.view({
		                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
		                        type: sap.ui.core.mvc.ViewType.JS
		                    });
		                    AttributeSetPanel.removeAllContent();
		                    AttributeSetPanel.addContent(AttributeSetView);
		                }
		            });
		            ruleNameCombo.setPlaceholder("Enter Rule Name");
		            ruleNameCombo.setTooltip("This field should be Alphabet");
		            ruleNameCombo.setEditable(true);
		            ruleNameComboTemplate = new sap.ui.core.ListItem({
		                text: "{distinctRule>RuleName}"
		            });
		            
		            ruleNameComboLabel = new sap.ui.commons.Label({
		                text	: "Rule Name:",
		                required: true,
		                labelFor: "ruleNameCombo"
		            });
		            
		            ruleTypeLabel = new sap.ui.commons.Label({
		                text	: "Type:",
		                labelFor: "ruleTypeCombo"
		            });
		            
		            ruleTypeCombo = new sap.ui.commons.DropdownBox({
		                items: [new sap.ui.core.ListItem({
		                    text: "SINGLE"
		                }), new sap.ui.core.ListItem({
		                    text: "PAIRED"
		                })],
		                change: function() {
		                    ruleTypeComboFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) 
		                    	mbox("ERROR", "Type", ValidationMessages.ATA_0086_RULEDESC_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) 
		                    	mbox("ERROR", "Type", ValidationMessages.ATA_0010_ALPHABETS);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ruleTypeComboFlag = true;
		                    }
		                }
		            });
		            ruleTypeCombo.setPlaceholder("Enter Type");
		            ruleTypeCombo.setTooltip("This field must be Alphabet");
		            
		            ruleValueLabel = new sap.ui.commons.Label({
		                text	: "Value:",
		                labelFor: "ruleValueTF"
		            });
		            
		            ruleValueTF = new sap.ui.commons.DropdownBox({
		                items: [new sap.ui.core.ListItem({
		                    text: "ALL"
		                }), new sap.ui.core.ListItem({
		                    text: "ANY"
		                })],
		                change: function() {
		                    ruleValueTFFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) 
		                    	mbox("ERROR", "Value", ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) 
		                    	mbox("ERROR", "Value", ValidationMessages.ATA_0010_ALPHABETS);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ruleValueTFFlag = true;
		                    }
		                }
		            });
		            ruleValueTF.setPlaceholder("Enter Value");
		            ruleValueTF.setTooltip("This field must be Alphabet");
		            
		            ruleSourceLabel = new sap.ui.commons.Label({
		                text	: "Source:",
		                labelFor: "ruleSourceCombo"
		            });
		            
		            ruleSourceCombo = new sap.ui.commons.DropdownBox({
			                items: [new sap.ui.core.ListItem({
			                    text: "CheckList"
			                }), new sap.ui.core.ListItem({
			                    text: "DCS"
			                })],
			                change: function() {
			                    ruleSourceComboFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH)
			                    	mbox("ERROR", "Source", ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
			                    else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) 
			                    	mbox("ERROR", "Source", ValidationMessages.ATA_0010_ALPHABETS);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        ruleSourceComboFlag = true;
			                    }
			                }
		            });
		            
		            ruleSourceCombo.setPlaceholder("Enter Source");
		            ruleSourceCombo.setTooltip("This field must be Alphabet");
		            
		            ruleCategoryLabel = new sap.ui.commons.Label({
		                text	: "Category:",
		                labelFor: "ruleCategoryCombo"
		            });
		            
		            ruleCategoryCombo = new sap.ui.commons.DropdownBox({
		                items: [new sap.ui.core.ListItem({
		                    text: "NCR"
		                }), new sap.ui.core.ListItem({
		                    text: "NA"
		                })],
		                change: function() {
		                    ruleCategoryComboFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) 
		                    	mbox("ERROR", "Category", ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
		                    else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) 
		                    	mbox("ERROR", "Category", ValidationMessages.ATA_0010_ALPHABETS);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ruleCategoryComboFlag = true;
		                    }
		                }
		            });
		            ruleCategoryCombo.setPlaceholder("Enter Category");
		            ruleCategoryCombo.setTooltip("This field must be Alphabet");
		            
		            ruleDescLabel = new sap.ui.commons.Label({
		                text	: "Rule Desc:",
		                labelFor: "ruleDescTF"
		            });
		            
		            ruleDescTF = new sap.ui.commons.TextField({
		                change: function() {
		                    ruleDescTFFlag = false;
		                    var currentValue = this.getValue();
		                    this.setValueState(sap.ui.core.ValueState.Error);
		                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) 
		                    	mbox("ERROR", "Rule Description", ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
		                    else if (currentValue.charAt("0") == " ") 
		                    	mbox("ERROR", "Rule Description", ValidationMessages.ATA_0016_EMPTY);
		                    else {
		                        this.setValueState(sap.ui.core.ValueState.Success);
		                        ruleDescTFFlag = true;
		                    }
		                }
		            });
		            ruleDescTF.setPlaceholder("Enter Rule Description");
		            ruleDescTF.setTooltip("This field must be Alphabet");
		            
		            createRuleButton = new sap.ui.commons.Button({
		                text	: "Add / Modify Rule",
		                style	: sap.ui.commons.ButtonStyle.Accept,
		                press	: createRule
		            });
		            
		            deleteRuleButton = new sap.ui.commons.Button({
		                text	: "Remove Rule",
		                style	: sap.ui.commons.ButtonStyle.Accept,
		                press	: deleteRule
		            });
		            
		            ruleNameCombo.attachChange(function() {
		                selectedRuleName      = ruleNameCombo.getValue();
		                singleRuleModel       = new sap.ui.model.json.JSONModel();
		                var oAttributeMapData = {};
		                oAttributeMapData.EntityName = "Rule";
		                oAttributeMapData.Condition = [{
		                    ColumnName: "RuleName",
		                    Value: selectedRuleName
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
			                            singleRuleModel.setData({
			                                ruleValues: data[0]
			                            });
			                        } else {
			                            singleRuleModel.setData({
			                                ruleValues: {}
			                            });
			                        }
			                        console.log('singleRuleModel-' + singleRuleModel.getJSON());
			                        sap.ui.getCore().setModel(singleRuleModel, "singleRuleModel");
			                        ruleDescTF.bindValue("singleRuleModel>/ruleValues/RuleDescription");
			                        ruleTypeCombo.bindValue("singleRuleModel>/ruleValues/RuleType");
			                        ruleSourceCombo.bindValue("singleRuleModel>/ruleValues/Source");
			                        ruleCategoryCombo.bindValue("singleRuleModel>/ruleValues/Category");
			                        ruleValueTF.bindValue("singleRuleModel>/ruleValues/Value");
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
		            if (!ruleNameFlag || ruleNameCombo.getValue() == '') {
		                ruleNameCombo.setValueState(sap.ui.core.ValueState.Error);
		                mbox("ERROR", "Rule Name", ValidationMessages.ATA_0016_EMPTY);
		                return false;
		            } else if (!ruleDescTFFlag) {
		                ruleDescTF.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            } else if (!ruleTypeComboFlag) {
		                ruleTypeCombo.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            } else if (!ruleSourceComboFlag) {
		                ruleSourceCombo.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            } else if (!ruleCategoryComboFlag) {
		                ruleCategoryCombo.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            } else if (!ruleValueTFFlag) {
		                ruleValueTF.setValueState(sap.ui.core.ValueState.Error);
		                return false;
		            }
		            return true;
		        }
		        
		        function createRule() {
		            var createJSONData 	= {};
		            var data 			= {};
		            var ruleName 		= ruleNameCombo.getValue().trim();
		            var ruleDescValue 	= ruleDescTF.getValue();
		            console.log("DAta ruleDescValue:-", ruleDescValue);
		            objectKeyGlobal = ruleName;
		            if (verifyInputField()) {
		                data.RuleName 			= ruleName;
		                data.RuleDescription 	= ruleDescValue;
		                data.RuleType 			= ruleTypeCombo.getValue();
		                data.Source 			= ruleSourceCombo.getValue();
		                data.Category 			= ruleCategoryCombo.getValue();
		                data.Value 				= ruleValueTF.getValue();
		                createJSONData.EntityName 	= "Rule";
		                createJSONData.SessionUser 	= sessionUserId;
		                createJSONData.JSONEntityData = data;
		                createJSONData.KeyData = {
		                    RuleName: ruleName
		                };
		                ENTITY_BASED_KEY = {
		                    RuleName: objectKeyGlobal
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
			                        refreshRule();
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
		        
		        function deleteRule() {
		            var deleteJSONData 		  = {};
		            var ruleName 			  = ruleNameCombo.getValue();
		            objectKeyGlobal 		  = ruleName;
		            deleteJSONData.EntityName = "Rule";
		            deleteJSONData.SessionUser = sessionUserId;
		            deleteJSONData.KeyData = {
		                RuleName: ruleName
		            };
		            ENTITY_BASED_KEY = {
		                RuleName: objectKeyGlobal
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
			                    ruleDescTF.setValue("");
			                    ruleTypeCombo.setValue("");
			                    ruleSourceCombo.setValue("");
			                    ruleCategoryCombo.setValue("");
			                    ruleValueTF.setValue("");
			                    refreshRule();
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1)
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        // this function is use to refresh Rule.
		        function refreshRule() {
		            var viewData 		= {};
		            viewData.EntityName = "Rule";
		            viewData.Projection = {
		                RuleName: true
		            };
		            viewData.OrderBy = [{
		                ColumnName: "RuleName",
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
			                success		: function(data) {
			                    var ruleModel = new sap.ui.model.json.JSONModel();
			                    ruleModel.setData({
			                        ruleRows: data
			                    });
			                    sap.ui.getCore().setModel(ruleModel, "ruleModel");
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
		            ruleModificationLayout = new sap.ui.commons.layout.MatrixLayout({
		                layoutFixed	: true,
		                width		: '680px',
		                columns		: 5,
		                widths		: ['160px', '160px', '150px', '150px', '50px']
		            });
		            
		            ruleModificationLayout.createRow(ruleNameComboLabel, ruleNameCombo);
		            ruleModificationLayout.createRow(ruleDescLabel, ruleDescTF);
		            ruleModificationLayout.createRow(ruleTypeLabel, ruleTypeCombo);
		            ruleModificationLayout.createRow(ruleSourceLabel, ruleSourceCombo);
		            ruleModificationLayout.createRow(ruleCategoryLabel, ruleCategoryCombo);
		            ruleModificationLayout.createRow(ruleValueLabel, ruleValueTF);
		            ruleModificationLayout.createRow(createRuleButton, deleteRuleButton);
		            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		            serverResponseMLC.setColSpan(4);
		            serverResponseMLC.addContent(ServerResponse);
		            ruleModificationLayout.createRow(serverResponseMLC);
		        }
		        return ruleModificationLayout;
         }
  });