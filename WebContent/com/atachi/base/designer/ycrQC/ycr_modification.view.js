function isReservedWord(value) {
    if (reservedWords.indexOf(value) == -1) return true;
    else return false;
}
sap.ui.jsview("com.atachi.base.designer.ycrQC.ycr_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.ycrQC.ycr_modification";
    },
    	createContent: function(oController) {
			        var ycrNameCombo 			= null;
			        var ycrNameComboLebel 		= null;
			        var YCRDescLabel 			= null;
			        var ycrDescTF 				= null;
			        var YCRTypeLabel 			= null;
			        var ycrTypeDropBox 			= null;
			        var saveYcrButton 			= null;
			        var deleteYcrButton		 	= null;
			        var AttributeNameLabel 		= null;
			        var attributeNameTF 		= null;
			        var IsCalculatedValueLabel 	= null;
			        var IsCalculatedValueCB 	= null;
			        var AttributeTypeLabel 		= null;
			        
			        var dataTypeDB 			= null;
			        var LengthLabel 		= null;
			        var LengthTF 			= null;
			        var PrecisionLabel 		= null;
			        var PrecisionTF 		= null;
			        var LowerLimitLabel 	= null;
			        var LowerLimitTF 		= null;
			        var UpperLimitLabel 	= null;
			        var UpperLimitTF 		= null;
			        var DefaultValueLabel 	= null;
			        var DefaultValueTF 		= null;
			        var YCRSetLabel 		= null;
			        var YCRSetTF 			= null;
			        var ProcessStepLabel 	= null;
			        var ProcessStepTF	 	= null;
			        var isCVFlag 			= "False";
			        var ycrNameFlag 		= true;
			        var ycrDescTFFlag 		= true;
			        var ycrAttributeTabel 	= null;
			        
			        var singleYcrAttributeModel = new sap.ui.model.json.JSONModel();
			        var attributeName = "";
			        var parameterDropBox = new sap.ui.commons.DropdownBox({
			            maxPopupItems: 9
			        });
			        parameterDropBox.setPlaceholder("Select Attribute");
			        var alphaArray = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
			        var alphaIndex = 0;
			        
			        ycrNameCombo = new sap.ui.commons.ComboBox({
			            change: function() {
			                ycrNameFlag = false;
			                var currentValue = this.getValue();
			                this.setValueState(sap.ui.core.ValueState.Error);
			                if (currentValue == '')
			                	mbox("ERROR", "YcrQC Name", ValidationMessages.ATA_0016_EMPTY);
			                else if (currentValue.length > ValidationLimits.ATA_182_YCR_YCR_NAME_MAX_LENGTH)
			                	mbox("ERROR", "YcrQC Name", ValidationMessages.ATA_0125_YCR_YCR_NAME_MAX_ERROR);
			                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
			                	mbox("ERROR", "YcrQC Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
			                else if (currentValue.charAt("0") == " ") 
			                	mbox("ERROR", "YcrQC Name", ValidationMessages.ATA_0016_EMPTY);
			                else {
			                    this.setValueState(sap.ui.core.ValueState.Success);
			                    ServerResponse.setText("");
			                    ycrNameFlag = true;
			                }
			            }
			        });
			        
			        createYcrComponents();
			        if (objectKeyGlobal != 'YCR') {
			            ycrNameValue = objectKeyGlobal;
			            ycrNameCombo.setValue(ycrNameValue);
			            try {
			                ycrNameCombo.fireChange();
			            } catch (exception) {
			                console.log("Ignore this Message=" + exception.message);
			            }
			            ENTITY_BASED_KEY = {
			                YcrName: ycrNameValue
			            };
			        }
			        
			        function createYcrComponents() {
			            ycrNameCombo.setPlaceholder("Enter YCR Name");
			            ycrNameCombo.setEditable(true);
			            ycrNameComboTemplate = new sap.ui.core.ListItem({
			                text: "{distinctYcr>ycrName}"
			            });
			            ycrNameComboLebel = new sap.ui.commons.Label({
			                text: "YCRQC Name:",
			                required: true,
			                labelFor: "ycrNameCombo"
			            });
			            YCRDescLabel = new sap.ui.commons.Label({
			                text: "YCRQC Desc:",
			                labelFor: "ycrDescTF"
			            });
			            
			            ycrDescTF = new sap.ui.commons.TextField({
			                change: function() {
			                    ycrDescTFFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue.length > ValidationLimits.ATA_143_YCR_YCR_DESC_MAX_LENGTH) 
			                    	mbox("ERROR", "Ycr Description", ValidationMessages.ATA_0055_YCR_YCR_DESC_MAX_ERROR);
			                    else if (currentValue.charAt("0") == " ") 
			                    	mbox("ERROR", "Ycr Description", ValidationMessages.ATA_0016_EMPTY);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        ycrDescTFFlag = true;
			                    }
			                }
			            });
			            
			            ycrDescTF.setPlaceholder("Enter Ycr Description");
			            ycrDescTF.setTooltip("This field should be Alphabet or Numeric");
			            YCRTypeLabel = new sap.ui.commons.Label({
			                text: "YCRQC Type:",
			                required: true,
			                labelFor: "ycrTypeDropBox"
			            });
			            
			            ycrTypeDropBox = new sap.ui.commons.DropdownBox({
			                maxPopupItems: 9,
			                editable: false,
			                change : function (){
			                	if(ycrTypeDropBox.getValue()!="Select"){
			                		ycrTypeDropBox.setValueState(sap.ui.core.ValueState.Success);
			                		return true;
			                	}
			                }
			            });
			            
			            ycrTypeDropBox.setPlaceholder("Select Category");
			            ycrTypeDropBox.addItem(new sap.ui.core.ListItem({
			                text: "Select"
			            }));
			            
			            for (var index = 0; index < dcsType_Category.length; index++) ycrTypeDropBox.addItem(new sap.ui.core.ListItem({
			                text: dcsType_Category[index]
			            }));
			            
			            ycrAttributeTabel = new sap.ui.table.DataTable({
			                visibleRowCount: 6,
			                editable: true,
			                selectionMode: sap.ui.table.SelectionMode.Single,
			                navigationMode: sap.ui.table.NavigationMode.Paginator,
			                enableColumnReordering: true,
			            });
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "AttributeName");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "Attribute Name"
			                }),
			                template: oControl,
			                sortProperty: "AttributeName",
			                filterProperty: "AttributeName",
			                edit: true
			            }));
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "IsCalculatedValue");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "Is Calculated Value"
			                }),
			                template: oControl,
			                sortProperty: "IsCalculatedValue",
			                filterProperty: "IsCalculatedValue"
			            }));
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "Formula");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "Formula"
			                }),
			                template: oControl,
			                sortProperty: "Formula",
			                filterProperty: "Formula"
			            }));
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "AttributeType");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "Attribute Type"
			                }),
			                template: oControl,
			                sortProperty: "AttributeType",
			                filterProperty: "AttributeType"
			            }));
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "Length");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "Length"
			                }),
			                template: oControl,
			                sortProperty: "Length",
			                filterProperty: "Length",
			            }));
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "Precision");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "Precision"
			                }),
			                template: oControl,
			                sortProperty: "Precision",
			                filterProperty: "Precision"
			            }));
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "LowerLimit");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "Lower Limit"
			                }),
			                template: oControl,
			                sortProperty: "LowerLimit",
			                filterProperty: "LowerLimit"
			            }));
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "UpperLimit");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "Upper Limit"
			                }),
			                template: oControl,
			                sortProperty: "UpperLimit",
			                filterProperty: "UpperLimit"
			            }));
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "DefaultValue");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "Default Value"
			                }),
			                template: oControl,
			                sortProperty: "DefaultValue",
			                filterProperty: "DefaultValue"
			            }));
			            
			            oControl = new sap.ui.commons.TextView().bindProperty("text", "YCRSet");
			            ycrAttributeTabel.addColumn(new sap.ui.table.Column({
			                label: new sap.ui.commons.Label({
			                    text: "YCRSet"
			                }),
			                template: oControl,
			                sortProperty: "YCRSet",
			                filterProperty: "YCRSet"
			            }));
			          
			            saveYcrButton = new sap.ui.commons.Button({
			                text: "Add / Modify YCR",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press : createYcr
			            });
			            
			            deleteYcrButton = new sap.ui.commons.Button({
			                text: "Remove YCRQC",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: deleteYcr
			            });
			            
			            ycrNameCombo.attachChange(function() {
			                selectedYcrName = ycrNameCombo.getValue().trim();
			                console.log("selectedCombo-" + selectedYcrName);
			                singleYcrModel = new sap.ui.model.json.JSONModel();
			                var oAttributeMapData = {};
			                oAttributeMapData.EntityName = "YCRQC";
			                oAttributeMapData.Condition = [{
			                    ColumnName: "YcrName",
			                    Value: selectedYcrName
			                }];
			                oAttributeMapData.schemaName = schemaPackName;
			                oAttributeMapData.cdsName    = cdsName;
			                
			                $.ajax({
				                    type		: "POST",
				                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				                    contentType	: "application/json",
				                    data		: JSON.stringify(oAttributeMapData),
				                    dataType	: "json",
				                    beforeSend	: function(data) { sap.ui.core.BusyIndicator.show(0);},
				                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
				                    success		: function(data) {
				                        if (data.length > 0) {
				                            ycrTypeDropBox.setEditable(true);
				                            singleYcrModel.setData({
				                                ycrValues: data[0]
				                            });
				                            console.log('singleYcrModel-' + singleYcrModel.getJSON());
				                            sap.ui.getCore().setModel(singleYcrModel, "singleYcrModel");
				                            ycrDescTF.bindValue("singleYcrModel>/ycrValues/YcrDescription");
				                            ycrTypeDropBox.bindValue("singleYcrModel>/ycrValues/YcrType");
				                            if (data[0].ModificationAllowed === "FALSE") {
				                                addYCRAttrButton.setEnabled(false);
				                                deleteYCRAttrButton.setEnabled(false);
				                                SaveYcrAttributeTable.setEnabled(false);
				                            }
				                        } else {
				                            ycrDescTF.setValue("");
				                            ycrTypeDropBox.setValue("Select");
				                            ycrTypeDropBox.setEditable(true);
				                        }
				                    },
				                    error: function(response) {
				                        console.log("Request Failed==>", response);
				                        if (response.responseText.indexOf('<html>') == -1) 
				                        	ServerResponse.setText(JSON.stringify(response.responseText));
				                        else ServerResponse.setText("Invalid Service Name");
				                    },
			                });
			                getYcrAttributeSet();
			            });
			            ServerResponse = new sap.ui.commons.TextView({
			                design: sap.ui.commons.TextViewDesign.H5
			            });
			        }
			        
			
			        function rowSelectionChange(oEvent) {
			            console.log("your_key");
			        }
			        
			        function verifyInputField() {
			            if (!ycrNameFlag || ycrNameCombo.getValue() == '') {
			                ycrNameCombo.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "YcrQC Name", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            } else if (ycrTypeDropBox.getValue()=="Select"){
			            	ycrTypeDropBox.setValueState(sap.ui.core.ValueState.Error);
			            	 mbox("ERROR", "YCRQC Type ", "Please Select The YCRQC Type");
		                     return false;
			            }else if (!ycrDescTFFlag) {
			                ycrDescTF.setValueState(sap.ui.core.ValueState.Error);
			                return false;
			            }
			            return true;
			        }
			        
			        function createYcr() {
			            var createJSONData = {};
			            var data = {};
			            var ycrName = ycrNameCombo.getValue().trim();
			            objectKeyGlobal = ycrName;
			            if (verifyInputField()) {
			                if (isReservedWord(ycrName)) {
			                    data.YcrName = ycrName;
			                    data.YcrDescription = ycrDescTF.getValue();
			                    data.YcrType = ycrTypeDropBox.getValue();
			                    createJSONData.EntityName = "YCRQC";
			                    createJSONData.SessionUser = sessionUserId;
			                    createJSONData.JSONEntityData = data;
			                    createJSONData.KeyData = {
			                        YcrName: ycrName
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
			                            ServerResponse.setText(response);
			                            refreshYCR();
			                          
			                        },
			                        error: function(response) {
			                            console.log("Request Failed==>", response);
			                            if (response.responseText.indexOf('<html>') == -1) 
			                            	ServerResponse.setText(JSON.stringify(response.responseText));
			                            else ServerResponse.setText("Invalid Service Name");
			                        },
			                    });
			                } else {
			                    ycrNameCombo.setValueState(sap.ui.core.ValueState.Error);
			                    ServerResponse.setText(ycrName + " is a Reseved Word.");
			                }
			            } else {
			                ServerResponse.setText("Please correct the input fields.");
			            }
			        }
			        
			        function refreshYCR() {
			           
			            var viewData = {};
			            viewData.EntityName = "YCRQC";
			            viewData.Projection = {
			                YcrName: true
			            };
			            viewData.OrderBy = [{
			                ColumnName: "YcrName",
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
			                    var ycrQCModel = new sap.ui.model.json.JSONModel();
			                    ycrQCModel.setData({
			                        ycrRows: data
			                    });
			                    sap.ui.getCore().setModel(ycrQCModel, "ycrQCModel");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) 
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
			            });
			        }
			        function deleteYcr() {
			            var createJSONData = {};
			            var ycrName = ycrNameCombo.getValue();
			            objectKeyGlobal = ycrName;
			            if (verifyInputField()) {
			                createJSONData.EntityName = "YCRQC";
			                createJSONData.SessionUser = sessionUserId;
			                createJSONData.KeyData = {
			                    YcrName: ycrName
			                };
			             
			                ENTITY_BASED_KEY = createJSONData.KeyData;
			                createJSONData.schemaName = schemaPackName;
			                createJSONData.cdsName    = cdsName;
			                
			                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/YCRAttrDeleteService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(createJSONData),
			                    dataType	: "json",
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success: function(response) {
			                        console.log("Result==>", response);
			                        ServerResponse.setText(response);
			                        refreshYCR();
			                        ycrDescTF.setValue("");
			                        ycrTypeDropBox.setValue("");
			                    },
			                    error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) 
			                        	ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
			                });
			            } else {
			                ServerResponse.setText("Please enter or select Operation ID in Combo Box.");
			            }
			        }
			        
			        function deleteYCRTable() {
			            console.log("DownloAD--");
			            selectedYcrName = ycrNameCombo.getValue();
			            ycrType = ycrTypeDropBox.getValue();
			            var createJSONData = {};
			            createJSONData.YcrName = selectedYcrName;
			            createJSONData.YcrType = ycrType;
			            createJSONData.Cmd = "Delete";
			            createJSONData.schemaName = schemaPackName;
			            createJSONData.cdsName    = cdsName;
			            
			            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/CreateYCRTable.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(createJSONData),
			                dataType	: "json",
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(response) {
			                    console.log("Result==>", response);
			                    ServerResponse.setText(response);
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) {
			                    } else ServerResponse.setText("Invalid Service Name");
			                },
			            });
			        }
			        
			        var addYCRAttrButton = new sap.ui.commons.Button({
			            text: "Add Attribute",
			            style: sap.ui.commons.ButtonStyle.Accept,
			            press: addYCRAttribute
			        });
			        
			        var deleteYCRAttrButton = new sap.ui.commons.Button({
			            text: "Delete Attribute",
			            style: sap.ui.commons.ButtonStyle.Accept,
			            press: deleteYCRAttrData
			        });
			        
			        SaveYcrAttributeTable = new sap.ui.commons.Button({
			            text: "Add/SaveYCRTable",
			            style: sap.ui.commons.ButtonStyle.Accept,
			            press: YcrTableAvailable
			        });
			        
			        saveYCRAttrResponseTV = new sap.ui.commons.TextView({
			            design: sap.ui.commons.TextViewDesign.H5
			        });
			        ycrAttrDialog = new sap.ui.commons.Dialog();
			        ycrAttrDialog.setKeepInWindow(true);
			        ycrAttrDialog.setTitle("Insert YCR Attribute Items");
			        ycrAttrDialog.setWidth("580px");
			        ycrAttrDialog.setHeight("450px");
			
			        function closeDialog(oControlEvent) {
			            oControlEvent.getSource().getParent().close();
			        }
			        ycrAttrDialog.setAutoClose(false);
			        var buttonClose = new sap.ui.commons.Button({
			            text: "Close",
			            press: closeDialog
			        });
			        ycrAttrDialog.setModal(true);
			        ycrAttrDialog.addButton(buttonClose);
			        ycrAttrDialog.setDefaultButton(buttonClose);
			        AttributeNameLabel = new sap.ui.commons.Label({
			            text: "AttributeName:",
			            labelFor: " attributeNameTF"
			        });
			        attributeNameTF = new sap.ui.commons.TextArea();
			        attributeNameTF.setPlaceholder("Enter AttributeName");
			        attributeNameTF.setTooltip("This field should be String");
			        attributeNameTF.setWidth("300px");
			        AttributeTypeLabel = new sap.ui.commons.Label({
			            text: " AttributeType:",
			            labelFor: " AttributeTypeTF"
			        });
			        IsCalculatedValueLabel = new sap.ui.commons.Label({
			            text: "IsCalculatedValue :",
			            labelFor: "IsCalculatedValue"
			        });
			        IsCalculatedValueCB = new sap.ui.commons.CheckBox({
			            change: function() {
			                if (this.getChecked()) {
			                    isCVFlag = "True";
			                    formula = "";
			                    formulaDialog.open();
			                } else {
			                    isCVFlag = "False";
			                }
			            }
			        });
			        var formula = "";
			        formulaLabel = new sap.ui.commons.Label({
			            text: "Generated Formula :",
			            labelFor: "formulaCB",
			        });
			        // create check box for certification.
			        formulaCB = new sap.ui.commons.TextField();
			        var formulaDialog = new sap.ui.commons.Dialog();
			        formulaDialog.setKeepInWindow(true);
			        formulaDialog.setTitle("Generate Formula");
			        formulaDialog.setWidth("530px");
			        formulaDialog.setHeight("200px");
			
			        function closeDialog(oControlEvent) {
			            oControlEvent.getSource().getParent().close();
			        }
			        formulaDialog.setAutoClose(false);
			        var buttonClose = new sap.ui.commons.Button({
			            text: "Close",
			            press: closeDialog
			        });
			        formulaDialog.addButton(buttonClose);
			        formulaDialog.setDefaultButton(buttonClose);
			        initializeFormulaDialog();
			
			        function initializeFormulaDialog() {
			            var formulaLayout = new sap.ui.commons.layout.MatrixLayout({
			                layoutFixed: true,
			                width: '480px',
			                columns: 4,
			                widths: ['160px', '100px', '100px', '100px']
			            });
			            
			            var symbolLayout = new sap.ui.commons.layout.MatrixLayout({
			                layoutFixed: true,
			                width: '385px',
			                columns: 7,
			                widths: ['55px', '55px', '55px', '55px', '55px', '55px', '55px']
			            });
			            
			            var additionButton = new sap.ui.commons.Button({
			                text: "+",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formula += "+";
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var subtractionButton = new sap.ui.commons.Button({
			                text: "-",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formula += "-";
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var multipleButton = new sap.ui.commons.Button({
			                text: "x",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formula += "*";
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var divisionButton = new sap.ui.commons.Button({
			                text: "/",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formula += "/";
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var openBraketButton = new sap.ui.commons.Button({
			                text: "(",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formula += "(";
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var closeBraketButton = new sap.ui.commons.Button({
			                text: ")",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formula += ")";
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var percentButton = new sap.ui.commons.Button({
			                text: "%",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formula += "%";
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var addFormulaButton = new sap.ui.commons.Button({
			                text: "FINISH",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formulaCB.setValue(formulaDisplay.getValue());
			                    formulaDialog.close();
			                }
			            });
			            
			            var addSymButton = new sap.ui.commons.Button({
			                text: "ADD",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    var temp = parameterDropBox.getValue();
			                    formula += temp.substring(0, 1);
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var removeSymButton = new sap.ui.commons.Button({
			                text: "REMOVE",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formula = formula.substring(0, formula.length - 1);
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var clearAllFormula = new sap.ui.commons.Button({
			                text: "CLEAR",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: function() {
			                    formula = "";
			                    formulaDisplay.setValue(formula);
			                }
			            });
			            
			            var formula = "";
			            var formulaDisplay = new sap.ui.commons.TextField({
			                width: "345px",
			                liveChange: function() {
			                    formula = this.value;
			                }
			            });
			            
			            formulaDisplay.setPlaceholder("Generated Formula");
			            var parameterLabel = new sap.ui.commons.Label({
			                text: "Attributes:",
			                labelFor: "parameterDropBox"
			            });
			            
			            var formulaDisplayMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			            formulaDisplayMLC.setColSpan(3);
			            formulaDisplayMLC.addContent(formulaDisplay);
			            formulaLayout.createRow(formulaDisplayMLC, addFormulaButton);
			            formulaLayout.createRow(parameterDropBox, addSymButton, removeSymButton, clearAllFormula);
			            symbolLayout.createRow(openBraketButton, closeBraketButton, additionButton, subtractionButton, multipleButton, divisionButton, percentButton);
			            formulaDialog.addContent(formulaLayout);
			            formulaDialog.addContent(symbolLayout);
			        }
			        LengthLabel = new sap.ui.commons.Label({
			            text: " Length:",
			            labelFor: " LengthTF"
			        });
			        
			        LengthTF = new sap.ui.commons.TextField();
			        LengthTF.setPlaceholder("Enter Length");
			        LengthTF.setTooltip("This field must be Integer");
			        PrecisionLabel = new sap.ui.commons.Label({
			            text: " Precision:",
			            labelFor: " PrecisionTF"
			        });
			        
			        PrecisionTF = new sap.ui.commons.TextField();
			        PrecisionTF.setPlaceholder("Enter Precision");
			        PrecisionTF.setTooltip("This field must be Integer");
			        LowerLimitLabel = new sap.ui.commons.Label({
			            text: " LowerLimit:",
			            labelFor: " LowerLimitTF"
			        });
			        
			        LowerLimitTF = new sap.ui.commons.TextField();
			        LowerLimitTF.setPlaceholder("Enter LowerLimit");
			        LowerLimitTF.setTooltip("This field must be DecimalFloat");
			        UpperLimitLabel = new sap.ui.commons.Label({
			            text: "  UpperLimit:",
			            labelFor: "  UpperLimitTF"
			        });
			        
			        UpperLimitTF = new sap.ui.commons.TextField();
			        UpperLimitTF.setPlaceholder("Enter UpperLimit");
			        UpperLimitTF.setTooltip("This field must be DecimalFloat");
			        DefaultValueLabel = new sap.ui.commons.Label({
			            text: " DefaultValue:",
			            labelFor: " DefaultValueTF"
			        });
			        
			        DefaultValueTF = new sap.ui.commons.TextField();
			        DefaultValueTF.setPlaceholder("Enter DefaultValue");
			        DefaultValueTF.setTooltip("This field must be DefaultValue");
			        YCRSetLabel = new sap.ui.commons.Label({
			            text: " YCRSet:",
			            labelFor: " YCRSetTF"
			        });
			        
			        YCRSetTF = new sap.ui.commons.DropdownBox();
			        YCRSetTF.setPlaceholder("Enter YCRSet");
			        YCRSetTF.setTooltip("This field must be YCRSet");
			        for (var index = 0; index < pdsSet.length; index++) YCRSetTF.addItem(new sap.ui.core.ListItem({
			            text: pdsSet[index]
			        }));
			        
			        ProcessStepLabel = new sap.ui.commons.Label({
			            text: " ProcessStep:",
			            labelFor: " ProcessStepTF"
			        });
			        
			        ProcessStepTF = new sap.ui.commons.DropdownBox();
			        ProcessStepTF.setPlaceholder("Enter ProcessStep");
			        ProcessStepTF.setTooltip("This field must be ProcessStep");
			        var operationTemplate = new sap.ui.core.ListItem({
			            text: "{operationunitRows>OperationName}"
			        });
			        
			        var distinctOperationModel = new sap.ui.model.json.JSONModel();
			        var oAttributeMapData = {};
			        oAttributeMapData.EntityName = "Operation";
			        oAttributeMapData.Projection = {
			            OperationName: true
			        };
			        oAttributeMapData.schemaName = schemaPackName;
			        oAttributeMapData.cdsName    = cdsName;
			        
			        $.ajax({
				            type		: "POST",
				            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryDistinctService.xsjs",
				            contentType	: "application/json",
				            data		: JSON.stringify(oAttributeMapData),
				            dataType	: "json",
				            beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
				            complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
				            success		: function(data) {
				                data[0].OperationName = '';
				                distinctOperationModel.setData({
				                    operationunitRows: data
				                });
				                sap.ui.getCore().setModel(distinctOperationModel, "operationunitRows");
				                ProcessStepTF.bindItems("operationunitRows>/operationunitRows", operationTemplate);
				            },
				            error: function(response) {
				                console.log("Request Failed==>", response);
				                if (response.responseText.indexOf('<html>') == -1) 
				                	ServerResponse.setText(JSON.stringify(response.responseText));
				                else ServerResponse.setText("Invalid Service Name");
				            },
			        });
			        
			        dataTypeDB = new sap.ui.commons.DropdownBox({
			            items: [new sap.ui.core.ListItem({
			                text: "Select",
			                key: ""
			            }), new sap.ui.core.ListItem({
			                text: "String",
			                key: "String"
			            }), new sap.ui.core.ListItem({
			                text: "Integer",
			                key: "Integer"
			            }), new sap.ui.core.ListItem({
			                text: "Boolean",
			                key: "Boolean"
			            }), new sap.ui.core.ListItem({
			                text: "DecimalFloat",
			                key: "DecimalFloat"
			            }), new sap.ui.core.ListItem({
			                text: "LocalDate",
			                key: "LocalDate"
			            })],
			            
			            change: function(oEvent) {
			                var selectedKey = (oEvent.oSource.getSelectedKey());
			                if (selectedKey == "Integer") {
			                    LengthTF.setValue("NA");
			                    PrecisionTF.setValue("NA");
			                    LowerLimitTF.setValue("");
			                    UpperLimitTF.setValue("");
			                    LengthTF.setEditable(false);
			                    PrecisionTF.setEditable(false);
			                    LowerLimitTF.setEditable(true);
			                    UpperLimitTF.setEditable(true);
			                    DefaultValueTF.setEditable(true);
			                } else if (selectedKey == "String") {
			                    PrecisionTF.setEditable(false);
			                    LowerLimitTF.setEditable(false);
			                    UpperLimitTF.setEditable(false);
			                    LengthTF.setEditable(true);
			                    DefaultValueTF.setEditable(true);
			                    PrecisionTF.setValue("NA");
			                    LowerLimitTF.setValue("NA");
			                    UpperLimitTF.setValue("NA");
			                    LengthTF.setValue("");
			                    DefaultValueTF.setValue("");
			                } else if (selectedKey == "Boolean") {
			                    LengthTF.setEditable(false);
			                    PrecisionTF.setEditable(false);
			                    LowerLimitTF.setEditable(false);
			                    UpperLimitTF.setEditable(false);
			                    DefaultValueTF.setEditable(true);
			                    LengthTF.setValue("NA");
			                    PrecisionTF.setValue("NA");
			                    UpperLimitTF.setValue("NA");
			                    DefaultValueTF.setValue("NA");
			                    DefaultValueTF.setValue("");
			                } else if (selectedKey == "DecimalFloat") {
			                    LengthTF.setEditable(false);
			                    PrecisionTF.setEditable(true);
			                    LowerLimitTF.setEditable(true);
			                    UpperLimitTF.setEditable(true);
			                    DefaultValueTF.setEditable(true);
			                    LengthTF.setValue("NA");
			                    PrecisionTF.setValue("");
			                    LowerLimitTF.setValue("");
			                    UpperLimitTF.setValue("");
			                    DefaultValueTF.setValue("");
			                } else if (selectedKey == "LocalDate") {
			                    LengthTF.setEditable(false);
			                    PrecisionTF.setEditable(false);
			                    LowerLimitTF.setEditable(false);
			                    UpperLimitTF.setEditable(false);
			                    DefaultValueTF.setEditable(false);
			                    LengthTF.setValue("NA");
			                    PrecisionTF.setValue("NA");
			                    LowerLimitTF.setValue("NA");
			                    UpperLimitTF.setValue("NA");
			                    DefaultValueTF.setValue("NA");
			                }
			            }
			        });
			        
			      
			        var ycrAttrItemLayout = new sap.ui.commons.layout.MatrixLayout({
			            width: '500px',
			            columns: 2,
			            widths: ['120px', '380px']
			        });
			        ycrAttrDialog.addContent(ycrAttrItemLayout);
			
			        function addYCRAttribute() {
			            IsCalculatedValueCB.getChecked(false);
			            isCVFlag = "False";
			            attributeNameTF.setValue(alphaArray[alphaIndex] + "__");
			            LengthTF.setValue("");
			            PrecisionTF.setValue("");
			            LowerLimitTF.setValue("");
			            UpperLimitTF.setValue("");
			            DefaultValueTF.setValue("");
			            ycrAttrDialog.open();
			        }
			        
			        var saveYCRAttrDataButton = new sap.ui.commons.Button({
			            text: "Save",
			            press: saveYCRAttrData
			        });
			        
			        ycrAttrItemLayout.createRow(AttributeNameLabel, attributeNameTF);
			        ycrAttrItemLayout.createRow(AttributeTypeLabel, dataTypeDB);
			        ycrAttrItemLayout.createRow(IsCalculatedValueLabel, IsCalculatedValueCB);
			        ycrAttrItemLayout.createRow(formulaLabel, formulaCB);
			        ycrAttrItemLayout.createRow(LengthLabel, LengthTF);
			        ycrAttrItemLayout.createRow(PrecisionLabel, PrecisionTF);
			        ycrAttrItemLayout.createRow(LowerLimitLabel, LowerLimitTF);
			        ycrAttrItemLayout.createRow(UpperLimitLabel, UpperLimitTF);
			        ycrAttrItemLayout.createRow(UpperLimitLabel, UpperLimitTF);
			        ycrAttrItemLayout.createRow(DefaultValueLabel, DefaultValueTF);
			        ycrAttrItemLayout.createRow(YCRSetLabel, YCRSetTF);
			       
			        ycrAttrItemLayout.createRow(saveYCRAttrDataButton);
			        var ycrMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			        ycrMLC.setColSpan(2);
			        ycrMLC.addContent(saveYCRAttrResponseTV);
			        ycrAttrItemLayout.createRow(ycrMLC);
			        
			        function getYcrAttributeSet() {
			            selectedYcrName = ycrNameCombo.getValue();
			            console.log("selectedCombo-" + selectedYcrName);
			           
			            var viewFilterData = {};
			            viewFilterData.EntityName = "YCRQCAttribute";
			            viewFilterData.Condition = [{
			                ColumnName: "YcrName",
			                Value: selectedYcrName
			            }];
			            viewFilterData.schemaName = schemaPackName;
			            viewFilterData.cdsName    = cdsName;
			            
			            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(viewFilterData),
			                dataType	: "json",
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(data) {
			                    parameterDropBox.removeAllItems();
			                    console.log("data--", data);
			                    alphaIndex = data.length;
			                    attributeNameTF.setValue(alphaArray[alphaIndex] + "__");
			                    for (var index = 0; index < data.length; index++) {
			                        if (data[index].AttributeType == "Integer" || data[index].AttributeType == "DecimalFloat") parameterDropBox.addItem(new sap.ui.core.ListItem({
			                            text: data[index].AttributeName
			                        }));
			                    }
			                    singleYcrAttributeModel.setData({
			                        ycrAttributeValues: data
			                    });
			                    sap.ui.getCore().setModel(singleYcrAttributeModel, "singleYcrAttributeModel");
			                    ycrAttributeTabel.setModel(singleYcrAttributeModel);
			                    ycrAttributeTabel.bindRows("/ycrAttributeValues");
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1)
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
			            });
			        }
			        TableAvailableDialog = new sap.ui.commons.Dialog();
			        TableAvailableDialog.setKeepInWindow(true);
			        TableAvailableDialog.setTitle("YCR Attribute Table");
			        TableAvailableDialog.setWidth("500px");
			        TableAvailableDialog.setHeight("150px");
			
			        function closeDialog(oControlEvent) {
			            oControlEvent.getSource().getParent().close();
			        }
			        TableAvailableDialog.setAutoClose(false);
			        var closeButton = new sap.ui.commons.Button({
			            text: "Close",
			            press: closeTableDialog
			        });
			        
			        var saveYCRTableButton = new sap.ui.commons.Button({
			            text: "Create Table",
			            press: saveYcrTable
			        });
			        
			        TableAvailableDialog.setDefaultButton(buttonClose);
			        DefaultValueLabel = new sap.ui.commons.Label({
			            text: " DefaultValue:",
			            labelFor: " DefaultValueTF"
			        });
			        
			        WarningTF = new sap.ui.commons.Label({
			            text: "All the data will be lost if you Recreate this YCR Table"
			        });
			
			        function closeTableDialog() {
			            TableAvailableDialog.close();
			        }
			        
			        var ycrTableLayout = new sap.ui.commons.layout.MatrixLayout({
			            width: '500px',
			            columns: 2,
			            widths: ['250px', '250px']
			        });
			        TableAvailableDialog.addContent(ycrTableLayout);
			        ycrTableLayout.createRow(WarningTF);
			        ycrTableLayout.createRow(saveYCRTableButton);
			        ycrTableLayout.createRow(closeButton);
			        
			        function YcrTableAvailable() {
			            console.log("Table availability.");
			            selectedYcrName = ycrNameCombo.getValue();
			            var createJSONData = {};
			            createJSONData.YcrName = selectedYcrName;
			            createJSONData.schemaName = schemaPackName;
			            createJSONData.cdsName    = cdsName;

			            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/IsYCRTableAvailable.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(createJSONData),
			                dataType	: "json",
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(response) {
			                    console.log("Result==>", response);
			                    if (response == "AVAILABLE") {
			                        TableAvailableDialog.open();
			                    } else saveYcrTable();
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1)
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
			            });
			        }
			        
			        function saveYcrTable() {
			            console.log("DownloAD--");
			            selectedYcrName = ycrNameCombo.getValue();
			            ycrType = ycrTypeDropBox.getValue();
			            var createJSONData = {};
			            createJSONData.YcrName = selectedYcrName;
			            createJSONData.YcrType = ycrType;
			            createJSONData.schemaName = schemaPackName;
			            createJSONData.cdsName    = cdsName;
			            
			            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/CreateYCRTable.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(createJSONData),
			                dataType	: "json",
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function(response) {
			                    console.log("Result==>", response);
			                    if (response == "Laptop Deleted and Created Sucessfully.") {
			                        ycrTableDialog.open();
			                    }
			                    ServerResponse.setText(response);
			                },
			                error: function(response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1)
			                    	ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
			            });
			        }
			        
			        function saveYCRAttrData() {
			            ycrName = ycrNameCombo.getValue();
			            if (ycrName != '') {
			                // createYcr();
			                var attributeNameCheck = attributeNameTF.getValue().split("__");
			                if (attributeNameCheck[1] != '') {
			                    saveYCRAttributeData();
			                } else {
			                    mbox("ERROR", "Attribute Name", "Field Should not be Empty");
			                    return false;
			                }
			                return true;
			            } else {
			                ServerResponse.setText("First Create YCR.");
			            }
			        }
			        
			        function verifyAttibuteField() {
			            var dataType = dataTypeDB.getValue();
			            console.log("dat", dataTypeDB.getValue());
			            if (attributeNameTF.getValue().trim() == "") {
			                mbox("ERROR", "YCR Attribute Name", "Field Should not be Empty");
			                return false;
			            } else if (dataType == "Select") {
			                mbox("ERROR", "YCR Attribute Type", "Please Select the Data Type");
			                return false;
			            } else if (dataType == "String") {
			                if (LengthTF.getValue().trim() == "") {
			                    mbox("ERROR", "Length Value", "Field Should not be Empty");
			                    return false;
			                } else if (LengthTF.getValue().length > ValidationLimits.ATA_102_APP_USER_ID_MAX_LENGTH) {
			                    mbox("ERROR", "Length", "Length Should be less than 15 character");
			                    return false;
			                } else if ((LengthTF.getValue()) <= (DefaultValueTF.getValue())) {
			                    mbox("ERROR", "DefaultValue", "DefaultValue Should be Lessthan Length");
			                    return false;
			                } else if (!LengthTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
			                    mbox("ERROR", "Length", "Field Should be Integer Values");
			                    return false;
			                } else if (!DefaultValueTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
			                    mbox("ERROR", "DefaultValue", "Field Should be Integer Values");
			                    return false;
			                }
			                if (DefaultValueTF.getValue().trim() == "") {
			                    mbox("ERROR", "Default Value", "Field Should not be Empty");
			                    return false;
			                }
			            } else if (dataType == "Integer") {
			                if (LowerLimitTF.getValue().trim() == "") {
			                    mbox("ERROR", "LowerLimit", "Field Should not be Empty");
			                    return false;
			                } else if (UpperLimitTF.getValue().trim() == "") {
			                    mbox("ERROR", "UpperLimit", "Field Should not be Empty");
			                    return false;
			                }
			                if (!LowerLimitTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
			                    mbox("ERROR", "LowerLimit", "Field Should be Integer Values");
			                    return false;
			                } else if (!UpperLimitTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
			                    mbox("ERROR", "UpperLimit", "Field Should be Integer Values");
			                    return false;
			                } else if (LowerLimitTF.getValue().length > ValidationLimits.ATA_168_APP_MAX_LENGTH) {
			                    mbox("ERROR", "LowerLimit", "LowerLimit Should be less than 8 charecter");
			                    return false;
			                } else if (UpperLimitTF.getValue().length > ValidationLimits.ATA_168_APP_MAX_LENGTH) {
			                    mbox("ERROR", "LowerLimit", "LowerLimit Should be less than 8 charecter");
			                    return false;
			                } else if (parseInt(LowerLimitTF.getValue()) >= parseInt(UpperLimitTF.getValue())) {
			                    mbox("ERROR", "LowerLimit", "LowerLimit Should be Lessthan Upper Limit");
			                    return false;
			                }
			                if (DefaultValueTF.getValue().trim() == "") {
			                    mbox("ERROR", "Default Value", "Field Should not be Empty");
			                    return false;
			                } else if (!DefaultValueTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
			                    mbox("ERROR", "Default Value", "Field Should not be Empty");
			                    return false;
			                } else if (parseInt(DefaultValueTF.getValue()) < parseInt(LowerLimitTF.getValue())) {
			                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
			                    return false;
			                } else if (parseInt(DefaultValueTF.getValue()) > parseInt(UpperLimitTF.getValue())) {
			                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
			                    return false;
			                }
			            } else if (dataType == "DecimalFloat") {
			                if (LowerLimitTF.getValue().trim() == "") {
			                    mbox("ERROR", "LowerLimit", "Field Should not be Empty");
			                    return false;
			                } else if (UpperLimitTF.getValue().trim() == "") {
			                    mbox("ERROR", "UpperLimit", "Field Should not be Empty");
			                    return false;
			                }
			                if (!LowerLimitTF.getValue().match(ValidationRegex.ATA_205_FLOAT)) {
			                    mbox("ERROR", "LowerLimit", "Field Should be Float Values");
			                    return false;
			                } else if (!UpperLimitTF.getValue().match(ValidationRegex.ATA_205_FLOAT)) {
			                    mbox("ERROR", "UpperLimit", "Field Should be Float Values");
			                    return false;
			                } else if (LowerLimitTF.getValue().length > ValidationLimits.ATA_168_APP_MAX_LENGTH) {
			                    mbox("ERROR", "LowerLimit", "LowerLimit Should be less than 8 charecter");
			                    return false;
			                } else if (UpperLimitTF.getValue().length > ValidationLimits.ATA_168_APP_MAX_LENGTH) {
			                    mbox("ERROR", "LowerLimit", "LowerLimit Should be less than 8 charecter");
			                    return false;
			                } else if (parseFloat(LowerLimitTF.getValue()) >= parseFloat(UpperLimitTF.getValue())) {
			                    mbox("ERROR", "LowerLimit", "LowerLimit Should be Lessthan Upper Limit");
			                    return false;
			                } else if (!DefaultValueTF.getValue().match(ValidationRegex.ATA_205_FLOAT)) {
			                    mbox("ERROR", "Default Value", "Field Should not be Empty");
			                    return false;
			                } else if ((parseFloat(DefaultValueTF.getValue()) < parseFloat(LowerLimitTF.getValue())) && (parseFloat(DefaultValueTF.getValue()) > parseFloat(UpperLimitTF.getValue()))) {
			                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
			                    return false;
			                } else if (parseFloat(DefaultValueTF.getValue()) > parseFloat(UpperLimitTF.getValue())) {
			                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
			                    return false;
			                }
			            }
			            return true;
			        }
			        
			        function saveYCRAttributeData() {
			            if (verifyAttibuteField()) {
			                ycrName = ycrNameCombo.getValue();
			                var AttributeNameValue = attributeNameTF.getValue();
			                var selectedKey = dataTypeDB.getSelectedKey();
			                var createJSONData = {};
			                var data = {};
			                if (AttributeNameValue != '') {
			                    if (isReservedWord(AttributeNameValue)) {
			                        if (selectedKey != '') {
			                            data.YcrName = ycrName;
			                            data.AttributeName = AttributeNameValue;
			                            data.IsCalculatedValue = isCVFlag;
			                            data.Formula = formulaCB.getValue();
			                            data.AttributeType = selectedKey;
			                            data.DefaultValue = DefaultValueTF.getValue();
			                            data.YCRSet = YCRSetTF.getValue();
			                            data.ProcessStep = "No Data";
			                            createJSONData.EntityName = "YCRQCAttribute";
			                            createJSONData.SessionUser = sessionUserId;
			                            createJSONData.KeyData = {
			                                YcrName: ycrName,
			                                AttributeName: AttributeNameValue,
			                                YCRSet: YCRSetTF.getValue()
			                            };
			                            var flag = true;
			                            if (selectedKey == "String") {
			                                var length = LengthTF.getValue();
			                                if (length.match(ValidationRegex.ATA_202_NUMERIC)) {
			                                    console.log("Entered");
			                                    data.Length = parseInt(length);
			                                    flag = true;
			                                } else {
			                                    LengthTF.setValueState(sap.ui.core.ValueState.Error);
			                                    saveYCRAttrResponseTV.setText("Length Must be Numaric and Greater Than Zero.");
			                                    flag = false;
			                                }
			                            } else if (selectedKey == "Integer") {
			                                var lowerLimit = LowerLimitTF.getValue();
			                                var upperLimit = UpperLimitTF.getValue();
			                                var defaultLimit = DefaultValueTF.getValue();
			                                if ((lowerLimit && upperLimit).match(ValidationRegex.ATA_205_FLOAT) || (lowerLimit && upperLimit).match(ValidationRegex.ATA_202_NUMERIC) && (lowerLimit && defaultLimit).match(ValidationRegex.ATA_205_FLOAT) || (lowerLimit && defaultLimit).match(ValidationRegex.ATA_202_NUMERIC)) {
			                                    data.LowerLimit = parseFloat(LowerLimitTF.getValue());
			                                    data.UpperLimit = parseFloat(upperLimit);
			                                    flag = true;
			                                } else {
			                                    flag = false;
			                                    LowerLimitTF.setValueState(sap.ui.core.ValueState.Error);
			                                    UpperLimitTF.setValueState(sap.ui.core.ValueState.Error);
			                                    DefaultValueTF.setValueState(sap.ui.core.ValueState.Error);
			                                    saveYCRAttrResponseTV.setText("LowerLimit , UpperLimit and DefaultLimitField Should Be Decimal Float Value.");
			                                }
			                            } else if (selectedKey == "DecimalFloat") {
			                                var precision = PrecisionTF.getValue();
			                                var lowerLimit = LowerLimitTF.getValue();
			                                var upperLimit = UpperLimitTF.getValue();
			                                console.log("lowerLimit", lowerLimit);
			                                console.log("upperLimit", upperLimit);
			                                if (precision.match(ValidationRegex.ATA_202_NUMERIC) && (lowerLimit && upperLimit).match(ValidationRegex.ATA_205_FLOAT)) {
			                                    data.Precision = parseInt(precision);
			                                    data.LowerLimit = parseFloat(lowerLimit);
			                                    data.UpperLimit = parseFloat(upperLimit);
			                                    flag = true;
			                                } else {
			                                    flag = false;
			                                    LowerLimitTF.setValueState(sap.ui.core.ValueState.Error);
			                                    UpperLimitTF.setValueState(sap.ui.core.ValueState.Error);
			                                    saveYCRAttrResponseTV.setText(" LowerLimit and UpperLimit Field Should Be Decimal Float Value.");
			                                }
			                            }
			                            if (flag) {
			                                createJSONData.JSONEntityData = data;
			                                createJSONData.schemaName = schemaPackName;
			                                createJSONData.cdsName    = cdsName;
			                                
			                                
			                                $.ajax({
			                                    type		: "POST",
			                                    url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateYCRService.xsjs",
			                                    contentType	: "application/json",
			                                    data		: JSON.stringify(createJSONData),
			                                    dataType	: "json",
			                                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                                    complete: function(data) {sap.ui.core.BusyIndicator.hide();
			                                    },
			                                    success: function(response) {
			                                        console.log("Result==>", response);
			                                        ServerResponse.setText(response);
			                                        getYcrAttributeSet();
			                                        
			                                    },
			                                    error: function(response) {
			                                        console.log("Request Failed==>", response);
			                                        if (response.responseText.indexOf('<html>') == -1)
			                                        	ServerResponse.setText(JSON.stringify(response.responseText));
			                                        else ServerResponse.setText("Invalid Service Name");
			                                    },
			                                });
			                            }
			                        } else {
			                            dataTypeDB.setValueState(sap.ui.core.ValueState.Error);
			                            saveYCRAttrResponseTV.setText("Please select  Attribute Type.");
			                        }
			                    } else {
			                        attributeNameTF.setValueState(sap.ui.core.ValueState.Error);
			                        saveYCRAttrResponseTV.setText(AttributeNameValue + " -is a Reseved Word.");
			                    }
			                } else {
			                    attributeNameTF.setValueState(sap.ui.core.ValueState.Error);
			                    saveYCRAttrResponseTV.setText("Please Enter Attribute name.");
			                }
			            }
			        }
			        ycrAttributeTabel.attachRowSelect(function(event) {
			            var selectedRow = event.getParameter("rowContext");
			            console.log('selectedRow-' + selectedRow);
			            attributeName = singleYcrAttributeModel.getProperty("AttributeName", selectedRow);
			            console.log("attributeName", attributeName);
			        });
			        
			        function deleteYCRAttrData() {
			            var createJSONData = {};
			            var ycrName = ycrNameCombo.getValue();
			            objectKeyGlobal = ycrName;
			            if (attributeName != '') {
			                createJSONData.EntityName = "YCRQCAttribute";
			                createJSONData.SessionUser = sessionUserId;
			                createJSONData.KeyData = {
			                    YcrName: ycrName,
			                    AttributeName: attributeName,
			                    YCRSet: YCRSetTF.getValue()
			                };
			                ENTITY_BASED_KEY = createJSONData.KeyData;
			                createJSONData.schemaName = schemaPackName;
			                createJSONData.cdsName    = cdsName;
			                
			                $.ajax({
			                    type: "POST",
			                    url: "/"+schemaPackName+"/xsds/designer/DeleteServicePDS.xsjs",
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
			                        ServerResponse.setText(response);
			                        getYcrAttributeSet();
			                    },
			                    error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) 
			                        	ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
			                });
			            } else {
			                ServerResponse.setText("Please select Attribute Name.");
			            }
			        }
			        
			        ycrModificationLayout = new sap.ui.commons.layout.MatrixLayout({
			            layoutFixed: true,
			            width: '680px',
			            columns: 5,
			            widths: ['200px', '200px', '150px', '110px', '10px']
			        });
			        
			        ycrModificationLayout.createRow(ycrNameComboLebel, ycrNameCombo);
			        ycrModificationLayout.createRow(YCRDescLabel, ycrDescTF);
			        ycrModificationLayout.createRow(YCRTypeLabel, ycrTypeDropBox);
			        ycrModificationLayout.createRow(saveYcrButton, deleteYcrButton);
			        var panel = new sap.ui.commons.Panel({
			            text: "Add/Remove YCRQC Attributes"
			        });
			        
			        panel.removeAllContent();
			        var ycrAttributeLayout = new sap.ui.commons.layout.MatrixLayout({
			            layoutFixed: true,
			            width: '800px',
			            columns: 3,
			            widths: ['200px', '200px', '400px']
			        });
			        
			        ycrAttributeLayout.createRow(addYCRAttrButton, deleteYCRAttrButton);
			        var attrTableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			        attrTableMLC.setColSpan(3);
			        attrTableMLC.addContent(ycrAttributeTabel);
			        ycrAttributeLayout.createRow(attrTableMLC);
			        panel.addContent(ycrAttributeLayout);
			        var attrPanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			        attrPanelMLC.setColSpan(5);
			        attrPanelMLC.addContent(panel);
			        ycrModificationLayout.createRow(attrPanelMLC);
			        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			        serverResponseMLC.setColSpan(5);
			        serverResponseMLC.addContent(ServerResponse);
			        ycrModificationLayout.createRow(serverResponseMLC);
			        return ycrModificationLayout;
    }
});