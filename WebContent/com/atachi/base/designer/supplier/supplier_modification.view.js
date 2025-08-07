sap.ui.jsview("com.atachi.base.designer.supplier.supplier_modification", {
    		getControllerName: function() {
    			return "com.atachi.base.designer.supplier.supplier_modification";
    		},
    createContent: function(oController) {
 	   
 	   
 	   console.log('testing the application in supplier_modification.view'+objectKeyGlobal);
			        var supplierNameCombo 		= null;
			        var supplierNameComboLebel 	= null;
			        var createSupplierButton 	= null;
			        var deleteSupplierButton 	= null;
			        supplierNameFlag 			= true;
			        addressLine1TFFlag 			= true;
			        addressLine2TFFlag 			= true;
			        cityTFFlag 					= true;
			        stateTFFlag 				= true;
			        countryTFFlag 				= true;
			        zipTFFlag 					= true;
			        emailIdTFFlag 				= true;
			        phoneNumberTFFlag 			= true;
			        
			        createSupplierComponents();
			        setLayouts();
			        
			        if (objectKeyGlobal != 'Supplier') {
			            var keyArray 		= objectKeyGlobal.split("__");
			            supplierNameValue 	= keyArray[0];
			            addressTypeValue 	= addressTypeTF.getValue();
			            supplierNameCombo.setValue(supplierNameValue);
			            addressTypeTF.setValue(addressTypeValue);
			            ENTITY_BASED_KEY = {
			                SupplierName: supplierNameValue,
			                AddressType: addressTypeValue
			            };
			            try {
			                supplierNameCombo.fireChange();
			            } catch (exception) {
			                console.log("Ignore this Message=" + exception.message);
			            }
			        }
			        
			        function createSupplierComponents() {
			            supplierNameCombo = new sap.ui.commons.ComboBox({
			                change: function() {
			                    supplierNameFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue == '')
			                    	mbox("ERROR", "Supplier Name", ValidationMessages.ATA_0016_EMPTY);
			                    else if (currentValue.length > ValidationLimits.ATA_116_CUST_CUSTOMERNAME_MAX_LENGTH)
			                    	mbox("ERROR", "Supplier Name", ValidationMessages.ATA_0104_SUPLIERNAME_LEVEL_LENGTH_MAX_ERROR);
			                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
			                    	mbox("ERROR", "Supplier Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
			                    else if (currentValue.charAt("0") == " ")
			                    	mbox("ERROR", "Supplier Name", ValidationMessages.ATA_0016_EMPTY);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        ServerResponse.setText("");
			                        supplierNameFlag = true;
			                    }
			                    AttributeSetView = sap.ui.view({
			                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
			                        type: sap.ui.core.mvc.ViewType.JS
			                    });
			                    AttributeSetPanel.removeAllContent();
			                    AttributeSetPanel.addContent(AttributeSetView);
			                }
			            });
			            supplierNameCombo.setPlaceholder("Enter Supplier Name");
			            supplierNameCombo.setTooltip("This field should be Alphabet or Numeric");
			            supplierNameCombo.setEditable(true);
			            supplierNameComboTemplate = new sap.ui.core.ListItem({
			                text: "{distinctSupplier>SupplierName}"
			            });
			            
			            supplierNameComboLebel = new sap.ui.commons.Label({
			                text: "Supplier Name:",
			                required: true,
			                labelFor: "supplierNameCombo"
			            });
			            
			            addressTypeLabel = new sap.ui.commons.Label({
			                text: "Address Type:",
			                required: true,
			            });
			            
			            addressTypeTF = new sap.ui.commons.DropdownBox();
			            addressTypeTF.setTooltip("AddressType");
			            addressTypeTF.setEditable(true);
			            addressTypeTF.setValue("Billing");
			            
			            var oItem = new sap.ui.core.ListItem();
			            oItem.setText("Billing");
			            addressTypeTF.addItem(oItem);
			            oItem = new sap.ui.core.ListItem();
			            oItem.setText("Shipping");
			            addressTypeTF.addItem(oItem);
			            oItem = new sap.ui.core.ListItem();
			            oItem.setText("Receiving");
			            addressTypeTF.addItem(oItem);
			            oItem = new sap.ui.core.ListItem();
			            oItem.setText("Other");
			            addressTypeTF.addItem(oItem);
			            addressLine1Label = new sap.ui.commons.Label({
			                text: "Address Line1:",
			                required: true,
			            });
			            
			            addressLine1TF = new sap.ui.commons.TextField({
			                change: function() {
			                    addressLine1TFFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue == '') 
			                    	mbox("ERROR", "Address Line1 ", ValidationMessages.ATA_0016_EMPTY);
			                    else if (currentValue.length > ValidationLimits.ATA_117_CUST_CUSTOMERADDRESSLINE1_MAX_LENGTH) 
			                    	mbox("ERROR", "Address Line1", ValidationMessages.ATA_0029_CUSTADDRESSLINE1_LEVEL_LENGTH_MAX_ERROR);
			                    else if (currentValue.charAt("0") == " ")
			                    	mbox("ERROR", "Address Line1", ValidationMessages.ATA_0016_EMPTY);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        addressLine1TFFlag = true;
			                    }
			                }
			            });
			            addressLine1TF.setPlaceholder("Enter Address Line1");
			            addressLine1TF.setTooltip("This field should be Alphabet or Numeric");
			            addressLine2Label = new sap.ui.commons.Label({
			                text: "Address Line2:",
			                required: true,
			            });
			            
			            addressLine2TF = new sap.ui.commons.TextField({
			                change: function() {
			                    addressLine2TFFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue == '') 
			                    	mbox("ERROR", "Address Line2 ", ValidationMessages.ATA_0016_EMPTY);
			                    else if (currentValue.length > ValidationLimits.ATA_118_CUST_CUSTOMERADDRESSLINE2_MAX_LENGTH) 
			                    	mbox("ERROR", "Address Line2", ValidationMessages.ATA_0030_CUSTADDRESSLINE2_LEVEL_LENGTH_MAX_ERROR);
			                    else if (currentValue.charAt("0") == " ") 
			                    	mbox("ERROR", "Address Line2", ValidationMessages.ATA_0016_EMPTY);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        addressLine2TFFlag = true;
			                    }
			                }
			            });
			            addressLine2TF.setPlaceholder("Enter Address Line2");
			            addressLine2TF.setTooltip("This field should be Alphabet or Numeric");
			            cityLabel = new sap.ui.commons.Label({
			                text: "City:",
			                required: true,
			            });
			            
			            cityTF = new sap.ui.commons.TextField({
			                change: function() {
			                    cityTFFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue == '') 
			                    	mbox("ERROR", "City", ValidationMessages.ATA_0016_EMPTY);
			                    else if (currentValue.length > ValidationLimits.ATA_119_CUST_CUSTOMERCITY_MAX_LENGTH) 
			                    	mbox("ERROR", "City", ValidationMessages.ATA_0031_CUSTCITY_LEVEL_LENGTH_MAX_ERROR);
			                    else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) 
			                    	mbox("ERROR", "City", ValidationMessages.ATA_0010_ALPHABETS);
			                    else if (currentValue.charAt("0") == " ") 
			                    	mbox("ERROR", "City", ValidationMessages.ATA_0016_EMPTY);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        cityTFFlag = true;
			                    }
			                }
			            });
			            cityTF.setPlaceholder("Enter City");
			            cityTF.setTooltip("This field must be Alphabet or Numeric");
			            stateLabel = new sap.ui.commons.Label({
			                text: "State:",
			                required: true,
			            });
			            
			            // creating text field for state.
			            stateTF = new sap.ui.commons.TextField({
			                change: function() {
			                    stateTFFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue == '')
			                    	mbox("ERROR", "State", ValidationMessages.ATA_0016_EMPTY);
			                    else if (currentValue.length > ValidationLimits.ATA_120_CUST_CUSTOMERSTATE_MAX_LENGTH) 
			                    	mbox("ERROR", "State", ValidationMessages.ATA_0032_CUSTSTATE_LEVEL_LENGTH_MAX_ERROR);
			                    else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) 
			                    	mbox("ERROR", "State", ValidationMessages.ATA_0010_ALPHABETS);
			                    else if (currentValue.charAt("0") == " ") 
			                    	mbox("ERROR", "State", ValidationMessages.ATA_0016_EMPTY);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        stateTFFlag = true;
			                    }
			                }
			            });
			            stateTF.setPlaceholder("Enter State");
			            stateTF.setTooltip("This field must be Alphabet");
			            countryLabel = new sap.ui.commons.Label({
			                text: "Country:",
			                required: true,
			            });
			            
			            // creating text field for country.
			            countryTF = new sap.ui.commons.TextField({
			                change: function() {
			                    countryTFFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue == '') 
			                    	mbox("ERROR", "Country", ValidationMessages.ATA_0016_EMPTY);
			                    else if (currentValue.length > ValidationLimits.ATA_121_CUST_CUSTOMERCOUNTRY_MAX_LENGTH) 
			                    	mbox("ERROR", "Country", ValidationMessages.ATA_0033_CUSTCOUNTRY_LEVEL_LENGTH_MAX_ERROR);
			                    else if (!currentValue.match(ValidationRegex.ATA_203_ALPHABETS)) 
			                    	mbox("ERROR", "Country", ValidationMessages.ATA_0010_ALPHABETS);
			                    else if (currentValue.charAt("0") == " ") 
			                    	mbox("ERROR", "Country", ValidationMessages.ATA_0016_EMPTY);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        countryTFFlag = true;
			                    }
			                }
			            });
			            countryTF.setPlaceholder("Enter Country");
			            countryTF.setTooltip("This field must be Alphabet");
			            zipLabel = new sap.ui.commons.Label({
			                text: "ZIP:",
			                required: true,
			            });
			            
			            // crating text field for zip.
			            zipTF = new sap.ui.commons.TextField({
			                change: function() {
			                    zipTFFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue == '') 
			                    	mbox("ERROR", "ZIP", ValidationMessages.ATA_0016_EMPTY);
			                    else if (currentValue.length > ValidationLimits.ATA_121_ZIP_MAX_LENGTH) 
			                    	mbox("ERROR", "ZIP", ValidationMessages.ATA_0033_ZIP_LEVEL_LENGTH_MAX_ERROR);
			                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) 
			                    	mbox("ERROR", "ZIP", ValidationMessages.ATA_009_NUMERIC);
			                    else if (currentValue.charAt("0") == " ") 
			                    	mbox("ERROR", "ZIP", ValidationMessages.ATA_0016_EMPTY);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        zipTFFlag = true;
			                    }
			                }
			            });
			            zipTF.setPlaceholder("Enter ZIP");
			            zipTF.setTooltip("This field must be Numeric");
			            emailIdLabel = new sap.ui.commons.Label({
			                text: "Email ID:",
			                required: true,
			            });
			            
			            // creating text field for email id.
			            emailIdTF = new sap.ui.commons.TextField({
			                change: function() {
			                    emailIdTFFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue == '') 
			                    	mbox("ERROR", "Email", ValidationMessages.ATA_0016_EMPTY);
			                    else if (currentValue.length > ValidationLimits.ATA_122_CUST_CUSTOMEREMAIL_MAX_LENGTH) 
			                    	mbox("ERROR", "Email", ValidationMessages.ATA_0034_CUSTEMAIL_LEVEL_LENGTH_MAX_ERROR);
			                    else if (!currentValue.match(ValidationRegex.ATA_204_EMAIL)) 
			                    	mbox("ERROR", "Email", ValidationMessages.ATA_0015_EMAIL_FORMAT_ERROR);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        emailIdTFFlag = true;
			                    }
			                }
			            });
			            emailIdTF.setPlaceholder("Enter Email ID");
			            emailIdTF.setTooltip("This field must be Email ID Formate");
			            phoneNumberLabel = new sap.ui.commons.Label({
			                text: "Phone Number:",
			                required: true,
			            });
			            
			            // creating text field for phone no.
			            phoneNumberTF = new sap.ui.commons.TextField({
			                change: function() {
			                    phoneNumberTFFlag = false;
			                    var currentValue = this.getValue();
			                    this.setValueState(sap.ui.core.ValueState.Error);
			                    if (currentValue == '') 
			                    	mbox("ERROR", "Phone Number", ValidationMessages.ATA_0016_EMPTY);
			                    else if (currentValue.length > ValidationLimits.ATA_123_CUST_CUSTOMERPHONE_MAX_LENGTH) 
			                    	mbox("ERROR", "Phone Number", ValidationMessages.ATA_0035_CUSTEPHONE_LEVEL_LENGTH_MAX_ERROR);
			                    else if (currentValue.length < 7) 
			                    	mbox("ERROR", "Phone Number", "Phone number length at least 7 number !");
			                    else if (!currentValue.match(ValidationRegex.ATA_207_PLUS_SYMBOL_WITH_NUMBER)) 
			                    	mbox("ERROR", "Phone Number", ValidationMessages.ATA_009_NUMERIC);
			                    else if (currentValue.charAt("0") == " ") 
			                    	mbox("ERROR", "Phone Number", ValidationMessages.ATA_0016_EMPTY);
			                    else {
			                        this.setValueState(sap.ui.core.ValueState.Success);
			                        phoneNumberTFFlag = true;
			                    }
			                }
			            });
			            phoneNumberTF.setPlaceholder("Enter Phone Number");
			            phoneNumberTF.setTooltip("This field must be Numaric");
			            
			            createSupplierButton = new sap.ui.commons.Button({
			                text: "Add / Modify Supplier",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: createSupplier
			            });
			            
			            deleteSupplierButton = new sap.ui.commons.Button({
			                text: "Remove Supplier",
			                style: sap.ui.commons.ButtonStyle.Accept,
			                press: deleteSupplier
			            });
			            
			            supplierNameCombo.attachChange(function() {
			                selectedSupplierName = supplierNameCombo.getValue();
			                selectedAddressType = addressTypeTF.getValue();
			                console.log("selectedCombo11-" + selectedAddressType);
			                singleSupplierModel = new sap.ui.model.json.JSONModel();
			                var oAttributeMapData = {};
			                oAttributeMapData.EntityName = "Supplier";
			                oAttributeMapData.Condition = [{
			                    ColumnName: "SupplierName",
			                    Value: selectedSupplierName
			                }, {
			                    ColumnName: "AddressType",
			                    Value: selectedAddressType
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
				                            console.log('singleWorkInsModel-' + data);
				                            singleSupplierModel.setData({
				                                supplierValues: data[0]
				                            });
				                            console.log('singleSupplierModel-' + singleSupplierModel.getJSON());
				                        } else {
				                            singleSupplierModel.setData({
				                                supplierValues: {}
				                            });
				                        }
				                        sap.ui.getCore().setModel(singleSupplierModel, "SupplierModel");
				                        addressTypeTF.bindValue("SupplierModel>/supplierValues/AddressType");
				                        addressLine1TF.bindValue("SupplierModel>/supplierValues/AddressLine1");
				                        addressLine2TF.bindValue("SupplierModel>/supplierValues/AddressLine2");
				                        cityTF.bindValue("SupplierModel>/supplierValues/City");
				                        stateTF.bindValue("SupplierModel>/supplierValues/State");
				                        countryTF.bindValue("SupplierModel>/supplierValues/Country");
				                        zipTF.bindValue("SupplierModel>/supplierValues/ZIP");
				                        emailIdTF.bindValue("SupplierModel>/supplierValues/EmailId");
				                        phoneNumberTF.bindValue("SupplierModel>/supplierValues/PhoneNumber");
				                    },
				                    error: function(response) {
				                        console.log("Request Failed==>", response);
				                        if (response.responseText.indexOf('<html>') == -1) 
				                        	ServerResponse.setText(JSON.stringify(response.responseText));
				                        else ServerResponse.setText("Invalid Service Name");
				                    },
			                });
			            });
			            
			            // this function is use to load supplier address and address related data.
			            addressTypeTF.attachChange(function() {
			                selectedSupplierName = supplierNameCombo.getValue();
			                selectedAddressType = addressTypeTF.getValue();
			                console.log("selectedCombo11-" + selectedAddressType);
			                singleSupplierModel = new sap.ui.model.json.JSONModel();
			                var oAttributeMapData = {};
			                oAttributeMapData.EntityName = "Supplier";
			                oAttributeMapData.Condition = [{
			                    ColumnName: "SupplierName",
			                    Value: selectedSupplierName
			                }, {
			                    ColumnName: "AddressType",
			                    Value: selectedAddressType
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
				                            singleSupplierModel.setData({
				                                supplierValues: data[0]
				                            });
				                            console.log('singleSupplierModel-' + singleSupplierModel.getJSON());
				                            sap.ui.getCore().setModel(singleSupplierModel, "singleSupplierModel");
				                            addressLine1TF.bindValue("singleSupplierModel>/supplierValues/AddressLine1");
				                            addressLine2TF.bindValue("singleSupplierModel>/supplierValues/AddressLine2");
				                            cityTF.bindValue("singleSupplierModel>/supplierValues/City");
				                            stateTF.bindValue("singleSupplierModel>/supplierValues/State");
				                            countryTF.bindValue("singleSupplierModel>/supplierValues/Country");
				                            zipTF.bindValue("singleSupplierModel>/supplierValues/ZIP");
				                            emailIdTF.bindValue("singleSupplierModel>/supplierValues/EmailId");
				                            phoneNumberTF.bindValue("singleSupplierModel>/supplierValues/PhoneNumber");
				                        } else {
				                            addressLine1TF.setValue("");
				                            addressLine2TF.setValue("");
				                            cityTF.setValue("");
				                            stateTF.setValue("");
				                            countryTF.setValue("");
				                            zipTF.setValue("");
				                            emailIdTF.setValue("");
				                            phoneNumberTF.setValue("");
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
			        
			        stateTFFlag 		= true;
			        countryTFFlag 		= true;
			        emailIdTFFlag 		= true;
			        phoneNumberTFFlag 	= true;
			        
			        function verifyInputField() {
			            if (!supplierNameFlag || supplierNameCombo.getValue() == '') {
			                supplierNameCombo.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "Supplier Name", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            } else if (!addressLine1TFFlag || addressLine1TF.getValue() == '') {
			                addressLine1TF.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "Address Line1", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            } else if (!addressLine2TFFlag || addressLine2TF.getValue() == '') {
			                addressLine2TF.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "Address Line2", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            } else if (!cityTFFlag || cityTF.getValue() == '') {
			                cityTF.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "City", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            } else if (!stateTFFlag || stateTF.getValue() == '') {
			                stateTF.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "State", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            } else if (!countryTFFlag || countryTF.getValue() == '') {
			                countryTF.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "Country", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            } else if (!zipTFFlag || zipTF.getValue() == '') {
			                zipTF.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "ZIP", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            } else if (!emailIdTFFlag || emailIdTF.getValue() == '') {
			                emailIdTF.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "Email", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            } else if (!phoneNumberTFFlag || phoneNumberTF.getValue() == '') {
			                phoneNumberTF.setValueState(sap.ui.core.ValueState.Error);
			                mbox("ERROR", "Phone Number", ValidationMessages.ATA_0016_EMPTY);
			                return false;
			            }
			            return true;
			        }
			        
			        // this function is use to create supplier 
			        function createSupplier() {
			            var createJSONData = {};
			            var data = {};
			            var supplierName = supplierNameCombo.getValue().trim();
			            var addressType = addressTypeTF.getValue();
			            objectKeyGlobal = supplierName;
			            if (verifyInputField()) {
			                data.SupplierName 	= supplierName;
			                data.AddressType 	= addressType;
			                data.AddressLine1 	= addressLine1TF.getValue();
			                data.AddressLine2 	= addressLine2TF.getValue();
			                data.City 			= cityTF.getValue();
			                data.State 			= stateTF.getValue();
			                data.Country 		= countryTF.getValue();
			                data.ZIP 			= zipTF.getValue();
			                data.EmailId 		= emailIdTF.getValue();
			                data.PhoneNumber 	= phoneNumberTF.getValue();
			                createJSONData.EntityName = "Supplier";
			                createJSONData.SessionUser = sessionUserId;
			                createJSONData.JSONEntityData = data;
			                createJSONData.KeyData = {
			                    SupplierName: supplierName,
			                    AddressType: addressType
			                };
			                data.adminUserId = sessionUserId;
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
				                        refreshSupplier();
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
			        
			        // this function is use to delete supplier 
			        function deleteSupplier() {
			            var deleteJSONData 	= {};
			            var supplierName 	= supplierNameCombo.getValue();
			            var addressType 	= addressTypeTF.getValue();
			            objectKeyGlobal 	= supplierName;
			            deleteJSONData.EntityName = "Supplier";
			            deleteJSONData.SessionUser = sessionUserId;
			            deleteJSONData.KeyData = {
			                SupplierName: supplierName,
			                AddressType: addressType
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
				                    addressLine1TF.setValue("");
				                    addressLine2TF.setValue("");
				                    cityTF.setValue("");
				                    stateTF.setValue("");
				                    countryTF.setValue("");
				                    zipTF.setValue("");
				                    emailIdTF.setValue("");
				                    phoneNumberTF.setValue("");
				                    refreshSupplier();
				                },
				                error: function(response) {
				                    console.log("Request Failed==>", response);
				                    if (response.responseText.indexOf('<html>') == -1) 
				                    	ServerResponse.setText(JSON.stringify(response.responseText));
				                    else ServerResponse.setText("Invalid Service Name");
				                },
			            });
			        }
			        
			        // this function is use to refresh supplier node.
			        function refreshSupplier() {
			            var viewData 		= {};
			            viewData.EntityName = "Supplier";
			            viewData.Projection = {
			                SupplierName: true
			            };
			            viewData.OrderBy = [{
			                ColumnName: "SupplierName",
			                Desc: false
			            }];
			            viewData.schemaName = schemaPackName;
			            viewData.cdsName    = cdsName;
			            
			            $.ajax({
				                type		: "POST",
				                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryDistinctService.xsjs",
				                contentType	: "application/json",
				                data		: JSON.stringify(viewData),
				                dataType	: "json",
				                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
				                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
				                success		: function(data) {
				                    var supplierModel = new sap.ui.model.json.JSONModel();
				                    supplierModel.setData({
				                        supplierRows: data
				                    });
				                    sap.ui.getCore().setModel(supplierModel, "supplierModel");
				                },
				                error: function(response) {
				                    console.log("Request Failed==>", response);
				                    if (response.responseText.indexOf('<html>') == -1) 
				                    	ServerResponse.setText(JSON.stringify(response.responseText));
				                    else ServerResponse.setText("Invalid Service Name");
				                },
			            });
			        }
			        
			        // this function is use to set layout of supplier ui
			        function setLayouts() {
			            supplierModificationLayout = new sap.ui.commons.layout.MatrixLayout({
			                layoutFixed	: true,
			                width		: '680px',
			                columns		: 5,
			                widths		: ['200px', '200px', '150px', '110px', '10px']
			            });
			            
			            supplierModificationLayout.createRow(supplierNameComboLebel, supplierNameCombo);
			            supplierModificationLayout.createRow(addressTypeLabel, addressTypeTF);
			            supplierModificationLayout.createRow(addressLine1Label, addressLine1TF);
			            supplierModificationLayout.createRow(addressLine2Label, addressLine2TF);
			            supplierModificationLayout.createRow(cityLabel, cityTF);
			            supplierModificationLayout.createRow(stateLabel, stateTF);
			            supplierModificationLayout.createRow(countryLabel, countryTF);
			            supplierModificationLayout.createRow(zipLabel, zipTF);
			            supplierModificationLayout.createRow(emailIdLabel, emailIdTF);
			            supplierModificationLayout.createRow(phoneNumberLabel, phoneNumberTF);
			            supplierModificationLayout.createRow(createSupplierButton, deleteSupplierButton);
			            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			            serverResponseMLC.setColSpan(4);
			            serverResponseMLC.addContent(ServerResponse);
			            supplierModificationLayout.createRow(serverResponseMLC);
			        }
			        return supplierModificationLayout;
    }
});