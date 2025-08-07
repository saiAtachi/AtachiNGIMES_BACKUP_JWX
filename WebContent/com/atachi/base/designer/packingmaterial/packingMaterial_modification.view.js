sap.ui.jsview("com.atachi.base.designer.packingmaterial.packingMaterial_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.packingmaterial.packingMaterial_modification";
    },
    createContent: function(oController) {
        console.log("Current Screen: PackingMaterial_modification.view.js");
        var packingMaterialModel = new sap.ui.model.json.JSONModel();
        var packingMaterialCombo = null;
        ServerResponse = null;
        var packagingMaterialLabel = null;
        var packagingMaterialDescLabel = null;
        var packagingMaterialDescTF = null;
        var CapacityLabel = null;
        var CapacityTF = null;
        var QuantityLabel = null;
        var QuantityTF = null;
        var CapacityLabel, ContentUOMLabel, ContentTypeLabel, PMUOMLabel, QuantityLabel, isLabelLabel;
        var CapacityTF, QuantityTF;
        var ContentUOMDropDown, ContentTypeDropDown, PMUOMDropDown, isLabelDropDown;
        var ContentUOMListBox, ContentTypeListBox, PMUOMListBox, isLabelListBox;
        var createButton = null;
        var deleteButton = null;
        CapacityLabel = new sap.ui.commons.Label({
            text: "Capacity:",
            required: true,
            labelFor: "CapacityTF",
        });
        CapacityTF = new sap.ui.commons.TextField({
            change: function() {
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                Capacity_flag = false;
                if (currentValue == '') {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    email_flag = true;
                }
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT))
                	mbox("ERROR", "Capacity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else if (currentValue.match(ValidationRegex.ATA_210_FLOAT) && (currentValue.length > ValidationLimits.ATA_174_ATTRIBUTESET_FLOAT_MAX_LENGTH)) {
                    mbox("ERROR", "Capacity", ValidationMessages.ATA_0098_ATTRIBUTESET_FLOAT_MAX_ERROR); //11
                }else if (!currentValue.match(ValidationRegex.ATA_210_FLOAT) && currentValue.match(ValidationRegex.ATA_209_INTEGER) && (currentValue.length > ValidationLimits.ATA_175_ATTRIBUTESET_INTEGER_MAX_LENGTH)) {
                    mbox("ERROR", "Capacity", ValidationMessages.ATA_0099_ATTRIBUTESET_INTEGER_MAX_ERROR); //7
                } else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) 
                	mbox("ERROR", "Capacity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else if (currentValue <= 0)
                	mbox("ERROR", "Capacity", "Capacity Should not be zero");
                else if (currentValue.charAt("0") == " ")
                	mbox("ERROR", "Capacity", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    Capacity_flag = true;
                }
            }
        });
        QuantityLabel = new sap.ui.commons.Label({
            text: "Quantity:",
            required: true,
            labelFor: "QuantityTF",
        });
        QuantityTF = new sap.ui.commons.TextField({
            change: function() {
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                quantity_flag = false;
                if (currentValue == '') {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    email_flag = true;
                }
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) 
                	mbox("ERROR", "Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else if (currentValue.match(ValidationRegex.ATA_210_FLOAT) && (currentValue.length > ValidationLimits.ATA_174_ATTRIBUTESET_FLOAT_MAX_LENGTH)) {
                    mbox("ERROR", "Quantity", ValidationMessages.ATA_0098_ATTRIBUTESET_FLOAT_MAX_ERROR); //11
                } else if (!currentValue.match(ValidationRegex.ATA_210_FLOAT) && currentValue.match(ValidationRegex.ATA_209_INTEGER) && (currentValue.length > ValidationLimits.ATA_175_ATTRIBUTESET_INTEGER_MAX_LENGTH)) {
                    mbox("ERROR", "Quantity", ValidationMessages.ATA_0099_ATTRIBUTESET_INTEGER_MAX_ERROR); //7
                } else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) 
                	mbox("ERROR", "Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else if (currentValue <= 0) 
                	mbox("ERROR", "Quantity", "Quantity Should not be zero");
                else if (currentValue.charAt("0") == " ") 
                	mbox("ERROR", "Quantity", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    quantity_flag = true;
                }
            }
        });
        ContentUOMLabel = new sap.ui.commons.Label({
            text: "UOM for Content:",
            required: true,
            labelFor: "ContentUOMDropDown",
        });
        ContentTypeLabel = new sap.ui.commons.Label({
            text: "Content Type:",
            required: true,
            labelFor: "ContentTypeDropDown",
        });
        PMUOMLabel = new sap.ui.commons.Label({
            text: "UOM for PM:",
            required: true,
            labelFor: "PMUOMDropDown",
        });
        isLabelLabel = new sap.ui.commons.Label({
            text: "isLabel:",
            required: true,
            labelFor: "isLabelDropDown",
        });
        ContentUOMListBox = new sap.ui.commons.ListBox({
            items: [
                new sap.ui.core.ListItem({
                    text: "Select"
                }),
                new sap.ui.core.ListItem({
                    text: "Mg"
                }),
                new sap.ui.core.ListItem({
                    text: "Grams"
                }),
                new sap.ui.core.ListItem({
                    text: "Kgs"
                }),
                new sap.ui.core.ListItem({
                    text: "Liters"
                }),
                new sap.ui.core.ListItem({
                    text: "Milliliters"
                }),
                new sap.ui.core.ListItem({
                    text: "EACH"
                })
            ]
        });
        ContentUOMDropDown = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select UOM for Content.",
            displaySecondaryValues: false,
            "association:listBox": ContentUOMListBox,
            change : function(){
            	if(ContentUOMDropDown.getValue()!="Select"){
            		ContentUOMDropDown.setValueState(sap.ui.core.ValueState.Success);
            		return true;
            	}
            }
        });
        
        
        ContentTypeListBox = new sap.ui.commons.ListBox({
            items: [
                new sap.ui.core.ListItem({
                    text: "Select"
                }),
                new sap.ui.core.ListItem({
                    text: "Liquid"
                }),
                new sap.ui.core.ListItem({
                    text: "Solid"
                })
            ]
        });
        ContentTypeDropDown = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select Content Type.",
            displaySecondaryValues: false,
            "association:listBox": ContentTypeListBox,
            change : function(){
            	if(ContentTypeDropDown.getValue()!="Select"){
            		ContentTypeDropDown.setValueState(sap.ui.core.ValueState.Success);
            		return true;
            	}
            }
        });
        PMUOMListBox = new sap.ui.commons.ListBox({
            items: [
                new sap.ui.core.ListItem({
                    text: "Select"
                }),
                new sap.ui.core.ListItem({
                    text: "Each"
                }),
                new sap.ui.core.ListItem({
                    text: "Kg"
                }),
                new sap.ui.core.ListItem({
                    text: "Mg"
                })
            ]
        });
        PMUOMDropDown = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select UOM for Packaging Material.",
            displaySecondaryValues: false,
            "association:listBox": PMUOMListBox,
            change : function(){
            	if(PMUOMDropDown.getValue()!="Select"){
            		PMUOMDropDown.setValueState(sap.ui.core.ValueState.Success);
            		return true;
            	}
            }
        });
        isLabelListBox = new sap.ui.commons.ListBox({
            items: [
                new sap.ui.core.ListItem({
                    text: "Select"
                }),
                new sap.ui.core.ListItem({
                    text: "True"
                }),
                new sap.ui.core.ListItem({
                    text: "False"
                })
            ]
        });
        isLabelDropDown = new sap.ui.commons.DropdownBox({
            tooltip: "Please Select Label Exists or Not.",
            displaySecondaryValues: false,
            "association:listBox": isLabelListBox
        });
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        createPackingMaterialModificationComponents();
        setLayouts();
        if (objectKeyGlobal != 'Application User') {
            packingMaterialCombo.setValue(objectKeyGlobal);
            try {
                packingMaterialCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                PackingMaterialName: objectKeyGlobal
            };
        }
        userid_flag = true;
        firstName_flag = true;
        lastName_flag = true;
        email_flag = true;
        password_flag = true;
        Capacity_flag = true;
        quantity_flag = true;

        function createPackingMaterialModificationComponents() {
            packingMaterialCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    packingMaterialCombo.setPlaceholder("Enter Packaging Material Name");
                    userid_flag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') 
                    	mbox("ERROR", "Packaging Material", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length < ValidationLimits.ATA_101_APP_USER_ID_MIN_LENGTH) 
                    	mbox("ERROR", "Packaging Material", "Packaging Material must be equal or more than 4 characters");
                    else if (currentValue.length > ValidationLimits.ATA_102_APP_USER_ID_MAX_LENGTH) 
                    	mbox("ERROR", "Packaging Material", ValidationMessages.ATA_0066_PACKING_MATERIAL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
                    	mbox("ERROR", "Packaging Material", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "Packaging Material", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        ServerResponse.setText("");
                        userid_flag = true;
                    }
                }
            });
            packingMaterialCombo.setTooltip("This field must be Alpha Numeric value");
            packingMaterialCombo.setEditable(true);
            packagingMaterialLabel = new sap.ui.commons.Label({
                text: "Packaging Material:",
                required: true,
                labelFor: "PackagingMaterialCombo",
            });
            packagingMaterialDescLabel = new sap.ui.commons.Label({
                text: "Packaging Material Desc:",
                required: true,
                labelFor: "PackagingMaterialDescription"
            });
            packagingMaterialDescTF = new sap.ui.commons.TextField({
                change: function() {
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    firstName_flag = false;
                    if (currentValue == '') {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        email_flag = true;
                    } else if (currentValue.length > ValidationLimits.ATA_103_APP_FIRSTNAME) 
                    	mbox("ERROR", "packaging Material Descrition", ValidationMessages.ATA_0095_PACKAGINGMATERIAL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                    	mbox("ERROR", "packaging Material Descrition", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "packaging Material Descrition", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        firstName_flag = true;
                    }
                }
            });
            packagingMaterialDescTF.setPlaceholder("Enter Packaging Material Description");
            packagingMaterialDescTF.setTooltip("This field must be Alphabet value");
            createButton = new sap.ui.commons.Button({
                text: "Add / Modify Packing Material",
                style: sap.ui.commons.ButtonStyle.Accept,
                press : createPackingMaterial
            });
            
            deleteButton = new sap.ui.commons.Button({
                text: "Remove Packing Material",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deletePackingMaterial
            });
            packingMaterialCombo.attachChange(function() {
                var slctdPackingMaterial = packingMaterialCombo.getValue();
                objectKeyGlobal = slctdPackingMaterial;
                console.log("slctdPackingMaterial-" + slctdPackingMaterial);
                viewModel1 = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "PackingMaterial";
                oAttributeMapData.Condition = [{
                    ColumnName: "PackingMaterialName",
                    Value: slctdPackingMaterial
                }];
                oAttributeMapData.OrderBy = [{
                    ColumnName: "PackingMaterialName",
                    Desc: false
                }];
                oAttributeMapData.Projection = {
                    PackingMaterialName: true,
                    PackingMaterialDescription: true,
                    Capacity: true,
                    ContentUOM: true,
                    ContentType: true,
                    PMUOM: true,
                    Quantity: true,
                    isLabel: true
                };
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;

                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(oAttributeMapData),
                    dataType	: "json",
                    success		: function(data) {
                        if (data != "") {
                            viewModel1.setData({
                                onSelectComb: data[0]
                            });
                            sap.ui.getCore().setModel(viewModel1, "onComboRows");
                            packagingMaterialDescTF.bindValue("onComboRows>/onSelectComb/PackingMaterialDescription");
                            CapacityTF.bindValue("onComboRows>/onSelectComb/Capacity");
                            ContentUOMDropDown.bindValue("onComboRows>/onSelectComb/ContentUOM");
                            ContentTypeDropDown.bindValue("onComboRows>/onSelectComb/ContentType");
                            PMUOMDropDown.bindValue("onComboRows>/onSelectComb/PMUOM");
                            QuantityTF.bindValue("onComboRows>/onSelectComb/Quantity");
                            isLabelDropDown.bindValue("onComboRows>/onSelectComb/isLabel");
                            console.log('Values binded');
                        } else {
                            packagingMaterialDescTF.setValue("");
                            CapacityTF.setValue("");
                            ContentUOMDropDown.setValue("Select");
                            ContentTypeDropDown.setValue("Select");
                            PMUOMDropDown.setValue("Select");
                            isLabelDropDown.setValue("Select");
                            QuantityTF.setValue("");
                            isLabelDropDown.setValue('True');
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
        }
        function verifyInputField() {
            if (!userid_flag || packingMaterialCombo.getValue() == '') {
                packingMaterialCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Packing Material", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!firstName_flag || packagingMaterialDescTF.getValue() == '') {
                packagingMaterialDescTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Packing Material Description", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!Capacity_flag || CapacityTF.getValue() == '') {
                CapacityTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Capacity", "Please Enter Capacity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if(ContentUOMDropDown.getValue()=="Select"){
            	ContentUOMDropDown.setValueState(sap.ui.core.ValueState.Error);
            	mbox("ERROR", "UOM for Content ", "Please Select The UOM for Content");
                return false;
            }else if(ContentTypeDropDown.getValue()=="Select"){
            	ContentTypeDropDown.setValueState(sap.ui.core.ValueState.Error);
            	 mbox("ERROR", "Content Type ", "Please Select The Content Type:");
                 return false;
            }else if(PMUOMDropDown.getValue()=="Select"){
            	PMUOMDropDown.setValueState(sap.ui.core.ValueState.Error);
            	 mbox("ERROR", "isLabel", "Please Select The isLabel");
                 return false;
            } else if (!quantity_flag || QuantityTF.getValue() == '') {
                QuantityTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Please Enter Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            return true;
        }
        
        function createPackingMaterial() {
            var createJSONData = {};
            var data = {};
            var packingMaterialId = packingMaterialCombo.getValue().trim();
            objectKeyGlobal = packingMaterialId;
            if (verifyInputField()) {
                data.PackingMaterialName = packingMaterialId;
                data.PackingMaterialDescription = packagingMaterialDescTF.getValue();
                data.Capacity = CapacityTF.getValue();
                data.ContentUOM = ContentUOMDropDown.getValue();
                data.ContentType = ContentTypeDropDown.getValue();
                data.PMUOM = PMUOMDropDown.getValue();
                data.Quantity = QuantityTF.getValue();
                data.isLabel = isLabelDropDown.getValue();
                createJSONData.EntityName = "PackingMaterial";
                createJSONData.SessionUser = sessionUserId;
                console.log("sessionId", sessionId);
                console.log("sessionUserId", sessionUserId);
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    PackingMaterialName: packingMaterialId
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(createJSONData),
                    dataType	: "json",
                    success		: function(response) {
                        console.log("Result==>", response);
                        console.log('try new 1');
                        var createPackJSONData = {};
                        var packdata = {};
                        var packingMaterialId = packingMaterialCombo.getValue().trim();
                        objectKeyGlobal = packingMaterialId;
                        packdata.SecondaryPackingMaterialName = packingMaterialId;
                        packdata.PackingMaterialDescription = packagingMaterialDescTF.getValue();
                        packdata.Capacity = CapacityTF.getValue();
                        packdata.ContentUOM = ContentUOMDropDown.getValue();
                        packdata.ContentType = ContentTypeDropDown.getValue();
                        packdata.PMUOM = PMUOMDropDown.getValue();
                        packdata.Quantity = QuantityTF.getValue();
                        packdata.isLabel = isLabelDropDown.getValue();
                        createPackJSONData.EntityName = "SecondaryPackingMaterial";
                        createPackJSONData.SessionUser = sessionUserId;
                        console.log("sessionId try", sessionId);
                        console.log("sessionUserId try", sessionUserId);
                        createPackJSONData.JSONEntityData = packdata;
                        createPackJSONData.KeyData = {
                            SecondaryPackingMaterialName: packingMaterialId
                        };
                        createPackJSONData.schemaName = schemaPackName;
                        createPackJSONData.cdsName = cdsName;

                        ENTITY_BASED_KEY = createPackJSONData.KeyData;
                        $.ajax({
                            type		: "POST",
                            url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateServiceSanove.xsjs",
                            contentType	: "application/json",
                            data		: JSON.stringify(createPackJSONData),
                            dataType	: "json",
                            success		: function(response) {
                                console.log("Result==>", response);
                                ServerResponse.setText(JSON.stringify(response));
                                refreshTreeNode();
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) 
                                	ServerResponse.setText(JSON.stringify(response.responseText));
                                else ServerResponse.setText("Invalid Service Name");
                            },
                        });
                        console.log('try new 2');
                        ServerResponse.setText(JSON.stringify(response));
                        refreshTreeNode();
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
        function deletePackingMaterial() {
            var deleteJSONData = {};
            var packingMaterialId = packingMaterialCombo.getValue();
            objectKeyGlobal = packingMaterialId;
            deleteJSONData.EntityName = "PackingMaterial";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                PackingMaterialName: packingMaterialId
            };
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName = cdsName;

            ENTITY_BASED_KEY = deleteJSONData.KeyData;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(deleteJSONData),
                dataType	: "json",
                success: function(response) {
                    console.log("Result==>", response);
                    deleteSecPackingMaterial();
                    ServerResponse.setText(JSON.stringify(response));
                    refreshTreeNode();
                    packagingMaterialDescTF.setValue("");
                    CapacityTF.setValue("");
                    ContentUOMDropDown.setValue('Mg');
                    ContentTypeDropDown.setValue('Liquid');
                    PMUOMDropDown.setValue('Each');
                    QuantityTF.setValue("");
                    isLabelDropDown.setValue('True');
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function deleteSecPackingMaterial() {
            var deleteJSONData = {};
            var packingMaterialId = packingMaterialCombo.getValue();
            objectKeyGlobal = packingMaterialId;
            deleteJSONData.EntityName = "SecondaryPackingMaterial";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                SecondaryPackingMaterialName: packingMaterialId
            };
            ENTITY_BASED_KEY = deleteJSONData.KeyData;
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName = cdsName;

            
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(deleteJSONData),
                dataType	: "json",
                success		: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    refreshTreeNode();
                    packagingMaterialDescTF.setValue("");
                    CapacityTF.setValue("");
                    ContentUOMDropDown.setValue('Mg');
                    ContentTypeDropDown.setValue('Liquid');
                    PMUOMDropDown.setValue('Each');
                    QuantityTF.setValue("");
                    isLabelDropDown.setValue('True');
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function refreshTreeNode() {
            var viewData = {};
            viewData.EntityName = "PackingMaterial";
            viewData.Projection = {
                PackingMaterialName: true
            };
            viewData.OrderBy = [{
                ColumnName: "PackingMaterialName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;

            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                success		: function(response) {
                    console.log("Result==>", response);
                    packingMaterialModel.setData({
                        packingMaterialRows: response
                    });
                    sap.ui.getCore().setModel(packingMaterialModel, "packingMaterialModel");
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
            packingMaterialModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['210px', '210px', '100px', '100px', '60px']
            });
            packingMaterialModificationLayout.createRow(packagingMaterialLabel, packingMaterialCombo);
            packingMaterialModificationLayout.createRow(packagingMaterialDescLabel, packagingMaterialDescTF);
            packingMaterialModificationLayout.createRow(CapacityLabel, CapacityTF);
            packingMaterialModificationLayout.createRow(ContentUOMLabel, ContentUOMDropDown);
            packingMaterialModificationLayout.createRow(ContentTypeLabel, ContentTypeDropDown);
            packingMaterialModificationLayout.createRow(PMUOMLabel, PMUOMDropDown);
            packingMaterialModificationLayout.createRow(QuantityLabel, QuantityTF);
            packingMaterialModificationLayout.createRow(isLabelLabel, isLabelDropDown);
            packingMaterialModificationLayout.createRow("", "");
            packingMaterialModificationLayout.createRow(createButton, deleteButton);
            packingMaterialServerResponse = new sap.ui.commons.layout.MatrixLayoutCell();
            packingMaterialServerResponse.setColSpan(4);
            packingMaterialServerResponse.addContent(ServerResponse);
            packingMaterialModificationLayout.createRow(packingMaterialServerResponse);
        }
        return packingMaterialModificationLayout;
    }
});