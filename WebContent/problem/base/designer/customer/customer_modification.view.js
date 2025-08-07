sap.ui.jsview("problem.base.designer.customer.customer_modification", {
    getControllerName: function() {
        return "problem.base.designer.customer.customer_modification";
    },
    createContent: function(oController) {
        var customerNameCombo = null;
        var customerNameComboLebel = null;
        var createCustomerButton = null;
        var deleteCustomerButton = null;
        customerNameFlag = true;
        addressLine1TFFlag = true;
        addressLine2TFFlag = true;
        cityTFFlag = true;
        stateTFFlag = true;
        countryTFFlag = true;
        zipTFFlag = true;
        emailIdTFFlag = true;
        phoneNumberTFFlag = true;
        createCustomerComponents();
        setLayouts();
        if (objectKeyGlobal != 'Customer') {
            var keyArray = objectKeyGlobal.split("__");
            customerNameValue = keyArray[0];
            addressTypeValue = addressTypeTF.getValue();
            console.log("121233", customerNameValue, addressTypeValue);
            customerNameCombo.setValue(customerNameValue);
            addressTypeTF.setValue(addressTypeValue);
            ENTITY_BASED_KEY = {
                CustomerName: customerNameValue,
                AddressType: addressTypeValue
            };
            try {
                customerNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
        }
        // this function is use to create components.
        function createCustomerComponents() {
            customerNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    customerNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') 
                    	mbox("ERROR", "Customer Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_116_CUST_CUSTOMERNAME_MAX_LENGTH) 
                    	mbox("ERROR", "Customer Name", ValidationMessages.ATA_0028_CUSTNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                    	mbox("ERROR", "Customer Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "Customer Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        customerNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "problem.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            customerNameCombo.setPlaceholder("Enter Customer Name");
            customerNameCombo.setTooltip("This field should be Alphabet or Numeric");
            customerNameCombo.setEditable(true);
            customerNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctCustomer>CustomerName}"
            });
            customerNameComboLebel = new sap.ui.commons.Label({
                text: "Customer Name:",
                required: true,
                labelFor: "customerNameCombo"
            });
            addressTypeLabel = new sap.ui.commons.Label({
                text: "Address Type:",
                required: true,
            });
            // creating drop box for address type.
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
            // creating text field for address line1.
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
            // creating text field for address line2.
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
            // creating text field for city.
            cityTF = new sap.ui.commons.TextField({
                change: function() {
                    cityTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '')
                    	mbox("ERROR", "City", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_119_CUST_CUSTOMERCITY_MAX_LENGTH) 
                    	mbox("ERROR", "City", ValidationMessages.ATA_0031_CUSTCITY_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                    	mbox("ERROR", "City", ValidationMessages.ATA_008_ALPHA_NUMERIC);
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
            // Create Add / modify Customer button
            createCustomerButton = new sap.ui.commons.Button({
                text: "Add / Modify Customer",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createCustomer
            });
            // Delete Customer button
            deleteCustomerButton = new sap.ui.commons.Button({
                text: "Remove Customer",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteCustomer
            });
            // this function is use to load selected customer data.
            customerNameCombo.attachChange(function() {
                selectedCustomerName = customerNameCombo.getValue();
                selectedAddressType = addressTypeTF.getValue();
                console.log("selectedCombo11-" + selectedAddressType);
                singleCustomerModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Customer";
                oAttributeMapData.Condition = [{
                    ColumnName: "CustomerName",
                    Value: selectedCustomerName
                }, {
                    ColumnName: "AddressType",
                    Value: selectedAddressType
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
                            console.log('singleWorkInsModel-' + data);
                            singleCustomerModel.setData({
                                customerValues: data[0]
                            });
                            console.log('singleCustomerModel-' + singleCustomerModel.getJSON());
                        } else {
                            singleCustomerModel.setData({
                                customerValues: {}
                            });
                        }
                        sap.ui.getCore().setModel(singleCustomerModel, "CustomerModel");
                        addressTypeTF.bindValue("CustomerModel>/customerValues/AddressType");
                        addressLine1TF.bindValue("CustomerModel>/customerValues/AddressLine1");
                        addressLine2TF.bindValue("CustomerModel>/customerValues/AddressLine2");
                        cityTF.bindValue("CustomerModel>/customerValues/City");
                        stateTF.bindValue("CustomerModel>/customerValues/State");
                        countryTF.bindValue("CustomerModel>/customerValues/Country");
                        zipTF.bindValue("CustomerModel>/customerValues/ZIP");
                        emailIdTF.bindValue("CustomerModel>/customerValues/EmailId");
                        phoneNumberTF.bindValue("CustomerModel>/customerValues/PhoneNumber");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            });
            // this function is use to load customer address and address related data.
            addressTypeTF.attachChange(function() {
                selectedCustomerName = customerNameCombo.getValue();
                selectedAddressType = addressTypeTF.getValue();
                console.log("selectedCombo11-" + selectedAddressType);
                singleCustomerModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Customer";
                oAttributeMapData.Condition = [{
                    ColumnName: "CustomerName",
                    Value: selectedCustomerName
                }, {
                    ColumnName: "AddressType",
                    Value: selectedAddressType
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
                        if (data != "") {
                            singleCustomerModel.setData({
                                customerValues: data[0]
                            });
                            console.log('singleCustomerModel-' + singleCustomerModel.getJSON());
                            sap.ui.getCore().setModel(singleCustomerModel, "singleCustomerModel");
                            addressLine1TF.bindValue("singleCustomerModel>/customerValues/AddressLine1");
                            addressLine2TF.bindValue("singleCustomerModel>/customerValues/AddressLine2");
                            cityTF.bindValue("singleCustomerModel>/customerValues/City");
                            stateTF.bindValue("singleCustomerModel>/customerValues/State");
                            countryTF.bindValue("singleCustomerModel>/customerValues/Country");
                            zipTF.bindValue("singleCustomerModel>/customerValues/ZIP");
                            emailIdTF.bindValue("singleCustomerModel>/customerValues/EmailId");
                            phoneNumberTF.bindValue("singleCustomerModel>/customerValues/PhoneNumber");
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
        stateTFFlag = true;
        countryTFFlag = true;
        emailIdTFFlag = true;
        phoneNumberTFFlag = true;
        // this function is use to verify input fields 
        function verifyInputField() {
            if (!customerNameFlag || customerNameCombo.getValue() == '') {
                customerNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Customer Name", ValidationMessages.ATA_0016_EMPTY);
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
        // this function is use to create customer 
        function createCustomer() {
            var createJSONData = {};
            var data = {};
            var customerName = customerNameCombo.getValue().trim();
            var addressType = addressTypeTF.getValue();
            objectKeyGlobal = customerName;
            if (verifyInputField()) {
                data.CustomerName = customerName;
                data.AddressType = addressType;
                data.AddressLine1 = addressLine1TF.getValue();
                data.AddressLine2 = addressLine2TF.getValue();
                data.City = cityTF.getValue();
                data.State = stateTF.getValue();
                data.Country = countryTF.getValue();
                data.ZIP = zipTF.getValue();
                data.EmailId = emailIdTF.getValue();
                data.PhoneNumber = phoneNumberTF.getValue();
                createJSONData.EntityName = "Customer";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    CustomerName: customerName,
                    AddressType: addressType
                };
                data.adminUserId = sessionUserId;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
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
                        refreshCustomer();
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
        // this function is use to delete customer 
        function deleteCustomer() {
            var deleteJSONData = {};
            var customerName = customerNameCombo.getValue();
            var addressType = addressTypeTF.getValue();
            objectKeyGlobal = customerName;
            deleteJSONData.EntityName = "Customer";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                CustomerName: customerName,
                AddressType: addressType
            };
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(deleteJSONData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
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
                    refreshCustomer();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to refresh customer node.
        function refreshCustomer() {
            var viewData = {};
            viewData.EntityName = "Customer";
            viewData.Projection = {
                CustomerName: true
            };
            viewData.OrderBy = [{
                ColumnName: "CustomerName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryDistinctService.xsjs",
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
                    var customerModel = new sap.ui.model.json.JSONModel();
                    customerModel.setData({
                        customerRows: data
                    });
                    sap.ui.getCore().setModel(customerModel, "customerModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to set layout of customer ui
        function setLayouts() {
            customerModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            customerModificationLayout.createRow(customerNameComboLebel, customerNameCombo);
            customerModificationLayout.createRow(addressTypeLabel, addressTypeTF);
            customerModificationLayout.createRow(addressLine1Label, addressLine1TF);
            customerModificationLayout.createRow(addressLine2Label, addressLine2TF);
            customerModificationLayout.createRow(cityLabel, cityTF);
            customerModificationLayout.createRow(stateLabel, stateTF);
            customerModificationLayout.createRow(countryLabel, countryTF);
            customerModificationLayout.createRow(zipLabel, zipTF);
            customerModificationLayout.createRow(emailIdLabel, emailIdTF);
            customerModificationLayout.createRow(phoneNumberLabel, phoneNumberTF);
            customerModificationLayout.createRow(createCustomerButton, deleteCustomerButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            customerModificationLayout.createRow(serverResponseMLC);
        }
        return customerModificationLayout;
    }
});