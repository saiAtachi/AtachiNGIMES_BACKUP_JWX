function isReservedWord(value) {
        if (reservedWords.indexOf(value) == -1) return true;
        else return false;
}
$("ClearPack.WebContent.com.atachi.base.core.services", "pds");
sap.ui.jsview("com.atachi.base.designer.pdsQC.pds_modification", {
        getControllerName: function() {
                return "com.atachi.base.designer.pdsQC.pds_modification";
        },
	        createContent: function(oController) {
	                var pdsNameCombo 		= null;
	                var pdsNameComboLebel 	= null;
	                var PDSDescLabel 		= null;
	                var pdsDescTF 			= null;
	                var PDSTypeLabel 		= null;
	                var pdsTypeDropBox 		= null;
	                var savePdsButton 		= null;
	                var deletePdsButton 	= null;
	                var AttributeNameLabel 	= null;
	                var attributeNameTF 	= null;
	                var IsHeaderTextLabel 	= null;
	                var IsHeaderTextCB 		= null;
	                var AttributeTypeLabel 	= null;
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
	                var PDSSetLabel 		= null;
	                var PDSSetTF 			= null;
	                var ProcessStepLabel 	= null;
	                var ProcessStepTF 		= null;
	                var isHeaderFlag	    = "False";
	                var pdsNameFlag 		= true;
	                var pdsDescTFFlag 		= true;
	                var pdsAttributeTabel 	= null;
	                
	                var singlePdsAttributeModel = new sap.ui.model.json.JSONModel();
	                var attributeName = "";
	                
	                pdsNameCombo = new sap.ui.commons.ComboBox({
	                        change: function() {
	                                pdsNameFlag = false;
	                                var currentValue = this.getValue();
	                                this.setValueState(sap.ui.core.ValueState.Error);
	                                if (currentValue == '') mbox("ERROR", "PdsQC Name", ValidationMessages.ATA_0016_EMPTY);
	                                else if (currentValue.length > ValidationLimits.ATA_183_PDS_PDS_NAME_MAX_LENGTH) mbox("ERROR", "PdsQC Name", ValidationMessages.ATA_0126_PDS_PDS_NAME_MAX_ERROR);
	                                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "PdsQC Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
	                                else if (currentValue.charAt("0") == " ") mbox("ERROR", "PdsQC Name", ValidationMessages.ATA_0016_EMPTY);
	                                else {
	                                        this.setValueState(sap.ui.core.ValueState.Success);
	                                        ServerResponse.setText("");
	                                        pdsNameFlag = true;
	                                }
	                        }
	                });
	                
	                createPdsComponents();
	                if (objectKeyGlobal != 'PDS') {
	                        pdsNameValue = objectKeyGlobal;
	                        pdsNameCombo.setValue(pdsNameValue);
	                        try {
	                                pdsNameCombo.fireChange();
	                        } catch (exception) {
	                                console.log("Ignore this Message=" + exception.message);
	                        }
	                        ENTITY_BASED_KEY = {
	                                PdsName: pdsNameValue
	                        };
	                }
	                
	               
	                function createPdsComponents() {
	                        pdsNameCombo.setPlaceholder("Enter PDS Name");
	                        pdsNameCombo.setEditable(true);
	                        pdsNameComboTemplate = new sap.ui.core.ListItem({
	                                text: "{distinctPds>pdsName}"
	                        });
	                        pdsNameComboLebel = new sap.ui.commons.Label({
	                                text: "PDSQC Name:",
	                                required: true,
	                                labelFor: "pdsNameCombo"
	                        });
	                        PDSDescLabel = new sap.ui.commons.Label({
	                                text: "PDSQC Desc:",
	                                labelFor: "pdsDescTF"
	                        });
	                        
	                        pdsDescTF = new sap.ui.commons.TextField({
	                                change: function() {
	                                        pdsDescTFFlag = false;
	                                        var currentValue = this.getValue();
	                                        this.setValueState(sap.ui.core.ValueState.Error);
	                                        if (currentValue.length > ValidationLimits.ATA_143_PDS_PDS_DESC_MAX_LENGTH) mbox("ERROR", "PdsQC Description", ValidationMessages.ATA_0055_PDS_PDS_DESC_MAX_ERROR);
	                                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "PdsQC Description", ValidationMessages.ATA_0016_EMPTY);
	                                       
	                                        else {
	                                                this.setValueState(sap.ui.core.ValueState.Success);
	                                                pdsDescTFFlag = true;
	                                        }
	                                }
	                        });
	                        
	                        pdsDescTF.setPlaceholder("Enter Pds Description");
	                        pdsDescTF.setTooltip("This field should be Alphabet or Numeric");
	                        PDSTypeLabel = new sap.ui.commons.Label({
	                                text     : "PDSQC Type:",
	                                required : true,
	                                labelFor : "pdsTypeDropBox"
	                        });
	                        
	                        pdsTypeDropBox = new sap.ui.commons.DropdownBox({
	                                maxPopupItems: 9,
	                                editable: false,
	                                change : function (){
	                                	if(pdsTypeDropBox.getValue()!="Select"){
	                                		pdsTypeDropBox.setValueState(sap.ui.core.ValueState.Success);
	                                		return true;
	                                	}
	                                }
	                          });
	                        
	                        pdsTypeDropBox.setPlaceholder("Select Category");
	                        pdsTypeDropBox.addItem(new sap.ui.core.ListItem({
	                                text: "Select"
	                        }));
	                        
	                        for (var index = 0; index < dcsType_Category.length; index++) pdsTypeDropBox.addItem(new sap.ui.core.ListItem({
	                                text: dcsType_Category[index]
	                        }));
	                        
	                        pdsAttributeTabel = new sap.ui.table.DataTable({
	                                visibleRowCount : 6,
	                                editable        : true,
	                                selectionMode   : sap.ui.table.SelectionMode.Single,
	                                navigationMode  : sap.ui.table.NavigationMode.Paginator,
	                                enableColumnReordering: true,
	                        });
	                        
	                        oControl = new sap.ui.commons.TextView().bindProperty("text", "AttributeName");
	                        pdsAttributeTabel.addColumn(new sap.ui.table.Column({
	                                label: new sap.ui.commons.Label({
	                                        text: "Attribute Name"
	                                }),
	                                template: oControl,
	                                sortProperty: "AttributeName",
	                                filterProperty: "AttributeName",
	                                edit: true
	                        }));
	                        
	                        oControl = new sap.ui.commons.TextView().bindProperty("text", "IsHeaderText");
	                        pdsAttributeTabel.addColumn(new sap.ui.table.Column({
	                                label: new sap.ui.commons.Label({
	                                        text: "Is Header Text"
	                                }),
	                                template: oControl,
	                                sortProperty: "IsHeaderText",
	                                filterProperty: "IsHeaderText"
	                        }));
	                        
	                        oControl = new sap.ui.commons.TextView().bindProperty("text", "AttributeType");
	                        pdsAttributeTabel.addColumn(new sap.ui.table.Column({
	                                label: new sap.ui.commons.Label({
	                                        text: "Attribute Type"
	                                }),
	                                template: oControl,
	                                sortProperty: "AttributeType",
	                                filterProperty: "AttributeType"
	                        }));
	                        
	                        oControl = new sap.ui.commons.TextView().bindProperty("text", "Length");
	                        pdsAttributeTabel.addColumn(new sap.ui.table.Column({
	                                label: new sap.ui.commons.Label({
	                                        text: "Length"
	                                }),
	                                template: oControl,
	                                sortProperty: "Length",
	                                filterProperty: "Length",
	                        }));
	                        
	                        oControl = new sap.ui.commons.TextView().bindProperty("text", "Precision");
	                        pdsAttributeTabel.addColumn(new sap.ui.table.Column({
	                                label: new sap.ui.commons.Label({
	                                        text: "Precision"
	                                }),
	                                template: oControl,
	                                sortProperty: "Precision",
	                                filterProperty: "Precision"
	                        }));
	                        
	                        oControl = new sap.ui.commons.TextView().bindProperty("text", "LowerLimit");
	                        pdsAttributeTabel.addColumn(new sap.ui.table.Column({
	                                label: new sap.ui.commons.Label({
	                                        text: "Lower Limit"
	                                }),
	                                template: oControl,
	                                sortProperty: "LowerLimit",
	                                filterProperty: "LowerLimit"
	                        }));
	                        
	                        oControl = new sap.ui.commons.TextView().bindProperty("text", "UpperLimit");
	                        pdsAttributeTabel.addColumn(new sap.ui.table.Column({
	                                label: new sap.ui.commons.Label({
	                                        text: "Upper Limit"
	                                }),
	                                template: oControl,
	                                sortProperty: "UpperLimit",
	                                filterProperty: "UpperLimit"
	                        }));
	                        
	                        oControl = new sap.ui.commons.TextView().bindProperty("text", "DefaultValue");
	                        pdsAttributeTabel.addColumn(new sap.ui.table.Column({
	                                label: new sap.ui.commons.Label({
	                                        text: "Default Value"
	                                }),
	                                template: oControl,
	                                sortProperty: "DefaultValue",
	                                filterProperty: "DefaultValue"
	                        }));
	                        
	                        oControl = new sap.ui.commons.TextView().bindProperty("text", "PDSSet");
	                        pdsAttributeTabel.addColumn(new sap.ui.table.Column({
	                                label: new sap.ui.commons.Label({
	                                        text: "PDSSet"
	                                }),
	                                template: oControl,
	                                sortProperty: "PDSSet",
	                                filterProperty: "PDSSet"
	                        }));
	                        
	                   
	                        savePdsButton = new sap.ui.commons.Button({
	                                text: "Add/Modify PDSQC",
	                                style: sap.ui.commons.ButtonStyle.Accept,
	                                press : createPds
	                             
	                        });
	                        
	                        deletePdsButton = new sap.ui.commons.Button({
	                                text: "Remove PDSQC",
	                                style: sap.ui.commons.ButtonStyle.Accept,
	                                press: deletePds
	                        });
	                        
	                        pdsNameCombo.attachChange(function() {
	                                selectedPdsName = pdsNameCombo.getValue().trim();
	                                console.log("selectedCombo-" + selectedPdsName);
	                                singlePdsModel = new sap.ui.model.json.JSONModel();
	                                var oAttributeMapData = {};
	                                oAttributeMapData.EntityName = "ProcessDataSetQC";
	                                oAttributeMapData.Condition = [{
	                                        ColumnName: "PdsName",
	                                        Value: selectedPdsName
	                                }];
	                                
	                                oAttributeMapData.schemaName = schemaPackName;
	                                oAttributeMapData.cdsName    = cdsName;
	                                
	                                $.ajax({
	                                        type: "POST",
	                                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	                                        contentType: "application/json",
	                                        data: JSON.stringify(oAttributeMapData),
	                                        dataType: "json",
	                                        beforeSend: function(data) {
	                                                sap.ui.core.BusyIndicator.show(0);
	                                        },
	                                        complete: function(data) {
	                                                sap.ui.core.BusyIndicator.hide();
	                                        },
	                                        success: function(data) {
	                                                if (data.length > 0) {
	                                                        pdsTypeDropBox.setEditable(true);
	                                                        singlePdsModel.setData({
	                                                                pdsValues: data[0]
	                                                        });
	                                                        console.log('singlePdsModel-' + singlePdsModel.getJSON());
	                                                        sap.ui.getCore().setModel(singlePdsModel, "singlePdsModel");
	                                                        pdsDescTF.bindValue("singlePdsModel>/pdsValues/PdsDescription");
	                                                        pdsTypeDropBox.bindValue("singlePdsModel>/pdsValues/PdsType");
	                                                        if (data[0].ModificationAllowed === "FALSE") {
	                                                                addPDSAttrButton.setEnabled(false);
	                                                                deletePDSAttrButton.setEnabled(false);
	                                                                SavePdsAttributeTable.setEnabled(false);
	                                                        }
	                                                } else {
	                                                        pdsDescTF.setValue("");
	                                                        pdsTypeDropBox.setValue("Select");
	                                                        pdsTypeDropBox.setEditable(true);
	                                                }
	                                        },error: function(response) {
	                                                console.log("Request Failed==>", response);
	                                                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
	                                                else ServerResponse.setText("Invalid Service Name");
	                                        },
	                                });
	                                        getPdsAttributeSet();
	                        });
	                        ServerResponse = new sap.ui.commons.TextView({
	                            design: sap.ui.commons.TextViewDesign.H5
	                        });
	                }
	
	                function rowSelectionChange(oEvent) {
	                                console.log("your_key");
	                 }
	                function verifyInputField() {
                            if (!pdsNameFlag || pdsNameCombo.getValue() == '') {
                                    pdsNameCombo.setValueState(sap.ui.core.ValueState.Error);
                                    mbox("ERROR", "PdsQC Name", ValidationMessages.ATA_0016_EMPTY);
                                    return false;
                            } else if(pdsTypeDropBox.getValue()=="Select"){
                            	pdsTypeDropBox.setValueState(sap.ui.core.ValueState.Error);
                            	mbox("ERROR", "PDSQC Type ", "Please Select The PDSQC Type");
                                 return false;
                            }else if (!pdsDescTFFlag) {
                                    pdsDescTF.setValueState(sap.ui.core.ValueState.Error);
                                    return false;
                            }
                            return true;
	                  }
	                
	                
	                function createPds() {
                            var createJSONData = {};
                            var data = {};
                            var pdsName = pdsNameCombo.getValue().trim();
                            objectKeyGlobal = pdsName;
                            if (verifyInputField()) {
                                    if (isReservedWord(pdsName)) {
                                            data.PdsName                  = pdsName;
                                            data.PdsDescription           = pdsDescTF.getValue();
                                            data.PdsType                  = pdsTypeDropBox.getValue();
                                            createJSONData.EntityName     = "ProcessDataSetQC";
                                            createJSONData.SessionUser    = sessionUserId;
                                            createJSONData.JSONEntityData = data;
                                            createJSONData.KeyData = {
                                                    PdsName: pdsName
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
                                                    beforeSend: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                                    complete: function(data) {sap.ui.core.BusyIndicator.hide();},
                                                    success: function(response) {
                                                            console.log("Result==>", response);
                                                            ServerResponse.setText(response);
                                                            refreshPDS();
                                                    },error: function(response) {
                                                            console.log("Request Failed==>", response);
                                                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                                            else ServerResponse.setText("Invalid Service Name");
                                                    },
                                            });
                                    } else {
                                            pdsNameCombo.setValueState(sap.ui.core.ValueState.Error);
                                            ServerResponse.setText(pdsName + " is a Reseved Word.");
                                    }
                            } else {
                                    ServerResponse.setText("Please correct the input fields.");
                            }
	                        }
	                
	                        
	                function refreshPDS() {
	                               
                            var viewData = {};
                            viewData.EntityName = "ProcessDataSetQC";
                            viewData.Projection = {
                                    PdsName: true
                            };
                            viewData.OrderBy = [{
                                    ColumnName: "PdsName",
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
                                    complete: function(data) {sap.ui.core.BusyIndicator.hide();},
                                    success: function(data) {
                                            var pdsQCModel = new sap.ui.model.json.JSONModel();
                                            pdsQCModel.setData({
                                                    pdsRows: data
                                            });
                                            sap.ui.getCore().setModel(pdsQCModel, "pdsQCModel");
                                    },
                                    error: function(response) {
                                            console.log("Request Failed==>", response);
                                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                            else ServerResponse.setText("Invalid Service Name");
                                    },
                            });
	                  }
	                        // this function is use to delete Pds
	                function deletePds() {
                            var createJSONData = {};
                            var pdsName = pdsNameCombo.getValue();
                            objectKeyGlobal = pdsName;
                            if (verifyInputField()) {
                                    createJSONData.EntityName = "ProcessDataSetQC";
                                    createJSONData.SessionUser = sessionUserId;
                                    createJSONData.KeyData = {
                                            PdsName: pdsName
                                    };
                                  
                                    ENTITY_BASED_KEY = createJSONData.KeyData;
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName    = cdsName;

                                    $.ajax({
                                            type		: "POST",
                                            url			: "/"+schemaPackName+"/xsds/designer/PDSAttrDeleteService.xsjs",
                                            contentType	: "application/json",
                                            data		: JSON.stringify(createJSONData),
                                            dataType	: "json",
                                            beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                            complete: function(data) {sap.ui.core.BusyIndicator.hide();},
                                            success: function(response) {
                                                    console.log("Result==>", response);
                                                    ServerResponse.setText(response);
                                                    refreshPDS();
                                                    pdsDescTF.setValue("");
                                                    pdsTypeDropBox.setValue("");
                                            },error: function(response) {
                                                    console.log("Request Failed==>", response);
                                                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                                    else ServerResponse.setText("Invalid Service Name");
                                            },
                                    });
                            } else {
                                    ServerResponse.setText("Please enter or select Operation ID in Combo Box.");
                            }
	                   }
	                
	                        // this function is use to delete PDS Table.
	                function deletePDSTable() {
                            selectedPdsName 		= pdsNameCombo.getValue();
                            pdsType				    = pdsTypeDropBox.getValue();
                            var createJSONData 		= {};
                            createJSONData.PdsName 	= selectedPdsName;
                            createJSONData.PdsType 	= pdsType;
                            createJSONData.Cmd 		= "Delete";
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName    = cdsName;
                            
                            $.ajax({
                                    type		: "POST",
                                    url			: "/"+schemaPackName+"/xsds/designer/CreatePDSTable.xsjs",
                                    contentType	: "application/json",
                                    data		: JSON.stringify(createJSONData),
                                    dataType	: "json",
                                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
                                    success: function(response) {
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
	                
	                
	                var addPDSAttrButton = new sap.ui.commons.Button({
	                        text   : "Add Attribute",
	                        style  : sap.ui.commons.ButtonStyle.Accept,
	                        press  : addPDSAttribute
	                });
	                
	                var deletePDSAttrButton = new sap.ui.commons.Button({
	                        text   : "Delete Attribute",
	                        style  : sap.ui.commons.ButtonStyle.Accept,
	                        press  : deletePDSAttrData
	                });
	                
	                SavePdsAttributeTable = new sap.ui.commons.Button({
	                        text  : "Add/SavePDSTable",
	                        style : sap.ui.commons.ButtonStyle.Accept,
	                        press : PdsTableAvailable
	                });
	                
	                savePDSAttrResponseTV = new sap.ui.commons.TextView({
	                        design: sap.ui.commons.TextViewDesign.H5
	                });
	                
	                pdsAttrDialog = new sap.ui.commons.Dialog();
	                pdsAttrDialog.setKeepInWindow(true);
	                pdsAttrDialog.setTitle("Insert PDS Attribute Items");
	                pdsAttrDialog.setWidth("530px");
	                pdsAttrDialog.setHeight("430px");
	
	                function closeDialog(oControlEvent) {
	                        oControlEvent.getSource().getParent().close();
	                }
	                
	                pdsAttrDialog.setAutoClose(false);
	                var buttonClose = new sap.ui.commons.Button({
	                        text: "Close",
	                        press: closeDialog
	                });
	                
	                pdsAttrDialog.addButton(buttonClose);
	                pdsAttrDialog.setDefaultButton(buttonClose);
	                pdsAttrDialog.setModal(true);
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
	                IsHeaderTextLabel = new sap.ui.commons.Label({
	                        text: "IsHeaderText :",
	                        labelFor: "IsHeaderText"
	                });
	                
	                // create check box for certification.
	                IsHeaderTextCB = new sap.ui.commons.CheckBox({
	                        change: function() {
	                                if (this.getChecked()) {
	                                        isHeaderFlag = "True";
	                                } else {
	                                        isHeaderFlag = "False";
	                                }
	                        }
	                });
	                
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
	                PDSSetLabel = new sap.ui.commons.Label({
	                        text: " PDSSet:",
	                        labelFor: " PDSSetTF"
	                });
	                
	                PDSSetTF = new sap.ui.commons.DropdownBox();
	                PDSSetTF.setPlaceholder("Enter PDSSet");
	                PDSSetTF.setTooltip("This field must be PDSSet");
	                for (var index = 0; index < pdsSet.length; index++) PDSSetTF.addItem(new sap.ui.core.ListItem({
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
	                                distinctOperationModel.setData({
	                                        operationunitRows: data
	                                });
	                                sap.ui.getCore().setModel(distinctOperationModel, "operationunitRows");
	                                ProcessStepTF.bindItems("operationunitRows>/operationunitRows", operationTemplate);
	                        },error: function(response) {
	                                console.log("Request Failed==>", response);
	                                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
	                                else ServerResponse.setText("Invalid Service Name");
	                        },
	                });
	                
	                
	                dataTypeDB = new sap.ui.commons.DropdownBox({
	                        items: [new sap.ui.core.ListItem({
	                                text: "Select",
	                                key	: ""
	                        }), new sap.ui.core.ListItem({
	                                text: "String",
	                                key	: "String"
	                        }), new sap.ui.core.ListItem({
	                                text: "Integer",
	                                key	: "Integer"
	                        }), new sap.ui.core.ListItem({
	                                text: "Boolean",
	                                key	: "Boolean"
	                        }), new sap.ui.core.ListItem({
	                                text: "DecimalFloat",
	                                key	: "DecimalFloat"
	                        }), new sap.ui.core.ListItem({
	                                text: "LocalDate",
	                                key	: "LocalDate"
	                        })],
	                        
	                        // this function is use to select field respected attribute type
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
	                
	                // creating layout for PDS Attribute.
	                var pdsAttrItemLayout = new sap.ui.commons.layout.MatrixLayout({
	                        width: '500px',
	                        columns: 2,
	                        widths: ['100px', '400px']
	                });
	                
	                pdsAttrDialog.addContent(pdsAttrItemLayout);
	
	                function addPDSAttribute() {
	                        pdsAttrDialog.open();
	                        IsHeaderTextCB.getChecked(false);
	                        isHeaderFlag = "False";
	                        attributeNameTF.setValue("");
	                        LengthTF.setValue("");
	                        PrecisionTF.setValue("");
	                        LowerLimitTF.setValue("");
	                        UpperLimitTF.setValue("");
	                        DefaultValueTF.setValue("");
	                }
	                
	                var savePDSAttrDataButton = new sap.ui.commons.Button({
	                        text: "Save",
	                        press: savePDSAttrData
	                });
	                
	                pdsAttrItemLayout.createRow(AttributeNameLabel, attributeNameTF);
	                pdsAttrItemLayout.createRow(AttributeTypeLabel, dataTypeDB);
	                pdsAttrItemLayout.createRow(IsHeaderTextLabel, IsHeaderTextCB);
	                pdsAttrItemLayout.createRow(LengthLabel, LengthTF);
	                pdsAttrItemLayout.createRow(PrecisionLabel, PrecisionTF);
	                pdsAttrItemLayout.createRow(LowerLimitLabel, LowerLimitTF);
	                pdsAttrItemLayout.createRow(UpperLimitLabel, UpperLimitTF);
	                pdsAttrItemLayout.createRow(UpperLimitLabel, UpperLimitTF);
	                pdsAttrItemLayout.createRow(DefaultValueLabel, DefaultValueTF);
	                pdsAttrItemLayout.createRow(PDSSetLabel, PDSSetTF);
	                pdsAttrItemLayout.createRow(savePDSAttrDataButton);
	                var pdsMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	                pdsMLC.setColSpan(2);
	                pdsMLC.addContent(savePDSAttrResponseTV);
	                pdsAttrItemLayout.createRow(pdsMLC);
	                
	                function getPdsAttributeSet() {
	                        selectedPdsName = pdsNameCombo.getValue();
	                        console.log("selectedCombo-" + selectedPdsName);
	                       
	                        var viewFilterData		 	= {};
	                        viewFilterData.EntityName 	= "ProcessDataSetQCAttribute";
	                        viewFilterData.Condition 	= [{
	                                ColumnName: "PdsName",
	                                Value: selectedPdsName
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
	                                        console.log("data--", data);
	                                        singlePdsAttributeModel.setData({
	                                                pdsAttributeValues: data
	                                        });
	                                        sap.ui.getCore().setModel(singlePdsAttributeModel, "singlePdsAttributeModel");
	                                        pdsAttributeTabel.setModel(singlePdsAttributeModel);
	                                        pdsAttributeTabel.bindRows("/pdsAttributeValues");
	                                },error: function(response) {
	                                        console.log("Request Failed==>", response);
	                                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
	                                        else ServerResponse.setText("Invalid Service Name");
	                                },
	                        });
	                }
	                
	                TableAvailableDialog = new sap.ui.commons.Dialog();
	                TableAvailableDialog.setKeepInWindow(true);
	                TableAvailableDialog.setTitle("PDS Attribute Table");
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
	                
	                var savePDSTableButton = new sap.ui.commons.Button({
	                        text: "Create Table",
	                        press: savePdsTable
	                });
	                
	                TableAvailableDialog.setDefaultButton(buttonClose);
	                DefaultValueLabel = new sap.ui.commons.Label({
	                        text: " DefaultValue:",
	                        labelFor: " DefaultValueTF"
	                });
	                WarningTF = new sap.ui.commons.Label({
	                        text: "All the data will be lost if you Recreate this PDS Table"
	                });
	
	                function closeTableDialog() {
	                         TableAvailableDialog.close();
	                 }
	                
	                var pdsTableLayout = new sap.ui.commons.layout.MatrixLayout({
	                        width: '500px',
	                        columns: 2,
	                        widths: ['250px', '250px']
	                });
	                
	                TableAvailableDialog.addContent(pdsTableLayout);
	                pdsTableLayout.createRow(WarningTF);
	                pdsTableLayout.createRow(savePDSTableButton);
	                pdsTableLayout.createRow(closeButton);
	                
	                // this function is use to test availability of Run time PDS Table.
	                function PdsTableAvailable() {
	                	
                            selectedPdsName 	   = pdsNameCombo.getValue();
                            var createJSONData 	   = {};
                            createJSONData.PdsName = selectedPdsName;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName    = cdsName;
                            
                            $.ajax({
                                    type: "POST",
                                    url: "/"+schemaPackName+"/xsds/designer/IsPDSTableAvailable.xsjs",
                                    contentType: "application/json",
                                    data: JSON.stringify(createJSONData),
                                    dataType: "json",
                                    beforeSend: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                    complete: function(data) {sap.ui.core.BusyIndicator.hide();},
                                    success: function(response) {
                                            console.log("Result==>", response);
                                            if (response == "AVAILABLE") {
                                                    TableAvailableDialog.open();
                                            } else savePdsTable();
                                    },error: function(response) {
                                            console.log("Request Failed==>", response);
                                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                            else ServerResponse.setText("Invalid Service Name");
                                    },
                            });
	                 }
	                        // this function is use to save PDS Table.
	                function savePdsTable() {
	                	
                            TableAvailableDialog.close();
                            selectedPdsName        = pdsNameCombo.getValue();
                            pdsType                = pdsTypeDropBox.getValue();
                            var createJSONData     = {};
                            createJSONData.PdsName = selectedPdsName;
                            createJSONData.PdsType = pdsType;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName    = cdsName;
                            
                            $.ajax({
                                    type		: "POST",
                                    url			: "/"+schemaPackName+"/xsds/designer/CreatePDSTable.xsjs",
                                    contentType	: "application/json",
                                    data		: JSON.stringify(createJSONData),
                                    dataType	: "json",
                                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                    complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
                                    success		: function(response) {
                                            console.log("Result==>", response);
                                            if (response == "Laptop Deleted and Created Sucessfully.") {
                                                    pdsTableDialog.open();
                                            }
                                            ServerResponse.setText(response);
                                    },error: function(response) {
                                            console.log("Request Failed==>", response);
                                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                            else ServerResponse.setText("Invalid Service Name");
                                    },
                            });
	                  }
	                
	                
	                function savePDSAttrData() {
                            pdsName = pdsNameCombo.getValue();
                            if (pdsName != '') {
                                    savePDSAttributeData();
                            } else {
                                    ServerResponse.setText("First Create PDS.");
                            }
	                  }
	                
	                function verifyAttibuteField() {
	                                var dataType = dataTypeDB.getValue();
	                                console.log("dat", dataTypeDB.getValue());
	                                if (attributeNameTF.getValue().trim() == "") {
	                                        mbox("ERROR", "PDS Attribute Name", "Field Should not be Empty");
	                                        return false;
	                                } else if (dataType == "Select") {
	                                        mbox("ERROR", "PDS Attribute Type", "Please Select the Data Type");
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
	                                                mbox("ERROR", "LowerLimit", "Field Should be Interger Values");
	                                                return false;
	                                        } else if (!UpperLimitTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
	                                                mbox("ERROR", "UpperLimit", "Field Should be Interger Values");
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
	                                        if (PrecisionTF.getValue().trim() == "" && !PrecisionTF.getValue().match(ValidationRegex.ATA_205_FLOAT)) {
	                                                mbox("ERROR", "Precision", "Field Should not be Empty and Should be an Float");
	                                                return false;
	                                        } else if ((PrecisionTF.getValue() > 3)) {
	                                                mbox("ERROR", "Precision", "Field Should be less than 3 and and greater than 0");
	                                                return false;
	                                        } else if (LowerLimitTF.getValue().trim() == "") {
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
	                                        } else if (DefaultValueTF.getValue().trim() == "") {
	                                                mbox("ERROR", "Default Value", "Field Should not be Empty");
	                                                return false;
	                                        } else if (!DefaultValueTF.getValue().match(ValidationRegex.ATA_205_FLOAT)) {
	                                                mbox("ERROR", "Default Value", "Field Should not be Empty");
	                                                return false;
	                                        } else if (parseFloat(DefaultValueTF.getValue()) < parseFloat(LowerLimitTF.getValue())) {
	                                                mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
	                                                return false;
	                                        } else if (parseFloat(DefaultValueTF.getValue()) > parseFloat(UpperLimitTF.getValue())) {
	                                                mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
	                                                return false;
	                                        }
	                                }
	                               
	                                return true;
	                        }
	                
	                function savePDSAttributeData() {
	                        if (verifyAttibuteField()) {
	                                pdsName = pdsNameCombo.getValue();
	                                var AttributeNameValue = attributeNameTF.getValue();
	                                var selectedKey = dataTypeDB.getSelectedKey();
	                                var createJSONData = {};
	                                var data = {};
	                                if (isReservedWord(AttributeNameValue)) {
	                                        data.PdsName 			= pdsName;
	                                        data.AttributeName 		= AttributeNameValue;
	                                        data.IsHeaderText 		= isHeaderFlag;
	                                        data.AttributeType 		= selectedKey;
	                                        data.DefaultValue 		= DefaultValueTF.getValue();
	                                        data.PDSSet 			= PDSSetTF.getValue();
	                                        data.ProcessStep 		= "No Data";
	                                        createJSONData.EntityName = "ProcessDataSetQCAttribute";
	                                        createJSONData.SessionUser = sessionUserId;
	                                        createJSONData.KeyData = {
	                                                PdsName: pdsName,
	                                                AttributeName: AttributeNameValue,
	                                                PDSSet: PDSSetTF.getValue()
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
	                                                        savePDSAttrResponseTV.setText("Length Must be Numeric and Greater Than Zero.");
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
	                                                        savePDSAttrResponseTV.setText("LowerLimit , UpperLimit and DefaultLimitField Should Be Decimal Float Value.");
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
	                                                        savePDSAttrResponseTV.setText(" LowerLimit and UpperLimit Field Should Be Decimal Float Value.");
	                                                }
	                                        }
	                                        if (flag) {
	                                                createJSONData.JSONEntityData = data;
	                                                createJSONData.schemaName = schemaPackName;
	                                                createJSONData.cdsName    = cdsName;
	                                                
	                                                $.ajax({
	                                                        type		: "POST",
	                                                        url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdatePDSService.xsjs",
	                                                        contentType	: "application/json",
	                                                        data		: JSON.stringify(createJSONData),
	                                                        dataType	: "json",
	                                                        beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
	                                                        complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
	                                                        success		: function(response) {
	                                                                console.log("Result==>", response);
	                                                                ServerResponse.setText(response);
	                                                                getPdsAttributeSet();
	                                                                pdsAttrDialog.close();
	                                                        },error: function(response) {
	                                                                console.log("Request Failed==>", response);
	                                                                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
	                                                                else ServerResponse.setText("Invalid Service Name");
	                                                        },
	                                                });
	                                        }
	                                } else {
	                                        attributeNameTF.setValueState(sap.ui.core.ValueState.Error);
	                                        savePDSAttrResponseTV.setText(AttributeNameValue + " -is a Reseved Word.");
	                                }
	                        } else {
	                                savePDSAttrResponseTV.setText("Please Enter Required fields.");
	                        }
	                }
	                pdsAttributeTabel.attachRowSelect(function(event) {
	                        var selectedRow = event.getParameter("rowContext");
	                        console.log('selectedRow-' + selectedRow);
	                        attributeName = singlePdsAttributeModel.getProperty("AttributeName", selectedRow);
	                        console.log("attributeName", attributeName);
	                });
	                
	                function deletePDSAttrData() {
                            var createJSONData = {};
                            var pdsName = pdsNameCombo.getValue();
                            objectKeyGlobal = pdsName;
                            if (attributeName != '') {
                                    createJSONData.EntityName = "ProcessDataSetQCAttribute";
                                    createJSONData.SessionUser = sessionUserId;
                                    createJSONData.KeyData = {
                                            PdsName: pdsName,
                                            AttributeName: attributeName,
                                            PDSSet: PDSSetTF.getValue()
                                    };
                                    ENTITY_BASED_KEY = createJSONData.KeyData;
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName    = cdsName;
                                    
                                    $.ajax({
                                            type		: "POST",
                                            url			: "/"+schemaPackName+"/xsds/designer/DeleteServicePDS.xsjs",
                                            contentType	: "application/json",
                                            data		: JSON.stringify(createJSONData),
                                            dataType	: "json",
                                            beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                            complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
                                            success		: function(response) {
                                                    console.log("Result==>", response);
                                                    ServerResponse.setText(response);
                                                    getPdsAttributeSet();
                                            },error: function(response) {
                                                    console.log("Request Failed==>", response);
                                                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                                    else ServerResponse.setText("Invalid Service Name");
                                            },
                                    });
                            } else {
                                    ServerResponse.setText("Please select Attribute Name.");
                            }
	                 }
	                
	                pdsModificationLayout = new sap.ui.commons.layout.MatrixLayout({
	                        layoutFixed: true,
	                        width: '680px',
	                        columns: 5,
	                        widths: ['200px', '200px', '150px', '110px', '10px']
	                });
	                
	                pdsModificationLayout.createRow(pdsNameComboLebel, pdsNameCombo);
	                pdsModificationLayout.createRow(PDSDescLabel, pdsDescTF);
	                pdsModificationLayout.createRow(PDSTypeLabel, pdsTypeDropBox);
	                pdsModificationLayout.createRow(savePdsButton, deletePdsButton);
	                var panel = new sap.ui.commons.Panel({
	                        text: "Add/Remove PDSQC Attributes"
	                });
	                panel.removeAllContent();
	                
	                var pdsAttributeLayout = new sap.ui.commons.layout.MatrixLayout({
	                        layoutFixed: true,
	                        width: '800px',
	                        columns: 3,
	                        widths: ['200px', '200px', '400px']
	                });
	                
	                pdsAttributeLayout.createRow(addPDSAttrButton, deletePDSAttrButton);
	                var attrTableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	                attrTableMLC.setColSpan(3);
	                attrTableMLC.addContent(pdsAttributeTabel);
	                pdsAttributeLayout.createRow(attrTableMLC);
	                panel.addContent(pdsAttributeLayout);
	                var attrPanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	                attrPanelMLC.setColSpan(5);
	                attrPanelMLC.addContent(panel);
	                pdsModificationLayout.createRow(attrPanelMLC);
	                var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	                serverResponseMLC.setColSpan(5);
	                serverResponseMLC.addContent(ServerResponse);
	                pdsModificationLayout.createRow(serverResponseMLC);
	                return pdsModificationLayout;
	       }
   });
