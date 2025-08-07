/*ValidationRegex = {
    ATA_214_DATED: /^[0-9./-]*$/i,
    ATA_215_DATED: /^[yyyy/MM/dd]*$/i,
    ATA_208_INTEGER_FLOAT :  /^((\d+$)|(\d{1,10}\.(?=\d{1,5})))/,
    ATA_216_FLOAT: /^\d+\.\d{0,3}$/,
}*/
sap.ui.jsview("com.atachi.base.shopfloor.FinishedMaterialMasterStorage", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.FinishedMaterialMasterStorage";
    },
    createContent: function(oController) {
        var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            widths: ['160px', '160px', '200px', '160px', '160px', '160px']
        });
        arraybatch = [];
        var data = {
            dataValue: new Date(),
            dataValue1: new Date(),
        };
        var esignValue = null;
        var approvedQty = null;
        var totalQty = null;
        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);
        var finishedGoodKey = null;
        var customerNameLabel = null;
        var customerNameCombo = null;
        var customerOrderNumberLabel = null;
        var customerOrderNumberCombo = null;
        var customerOrderDateLabel = null;
        var customerOrderDateText = null;
        var productNameLabel = null;
        var productNameCombo = null;
        var batchNumberLabel = null;
        var batchNumberText = null;
        
        var plannedQtyLabel = null;
        var plannedQtyText = null;
        var pricePerLabel = null;
        var pricePerText = null;
        var uomLabel = null;
        var deliveryDateLabel = null;
        var deliveryDateText = null;
        var shippingRemarksLabel = null;
        var shippingRemarksText = null;
        var shippingInformationLabel = null;
        var shippingInformationText = null;
        var sampleLabel = null;
        var partNumberGlobal = null;
        var bomGlobal = null;
        var customerOrderNumberflag = null;
        var productQtyFlag = null;
        var pricePerFlag = null;
        var priceFlag = false;
        var customerFlag = false;
        var deliveryFlag = false;
        weighingCols = {
            "cols": [{
                "ColumnName": "Batch Number",
                "BindingAttribute": "BatchNumber",
            }, {
                "ColumnName": "Product Name",
                "BindingAttribute": "ProductName",
            }, {
                "ColumnName": "Product Quantity",
                "BindingAttribute": "Quantity",
            }, {
                "ColumnName": "Approved Quantity",
                "BindingAttribute": "ApprovedQuantity",
            }, {
                "ColumnName": "Rejected Quantity",
                "BindingAttribute": "RejectedQuantity",
            }, {
                "ColumnName": "Consumed Quantity",
                "BindingAttribute": "ConsumedQuantity",
            }, {
                "ColumnName": "Total Quantity",
                "BindingAttribute": "TotalQuantity",
            }, {
                "ColumnName": "Product Status",
                "BindingAttribute": "ProductStatus",
            }, {
                "ColumnName": "Price",
                "BindingAttribute": "Price",
            }, {
                "ColumnName": "CreatedBy",
                "BindingAttribute": "CreatedBy",
            }, {
                "ColumnName": "ApprovedBy",
                "BindingAttribute": "ApprovedBy",
            }, {
                "ColumnName": "Customer OrderDate",
                "BindingAttribute": "CustomerOrderDate"
            }, {
                "ColumnName": "Delivery Date",
                "BindingAttribute": "DeliveryDate",
            }, {
                "ColumnName": "Authorized Date",
                "BindingAttribute": "AuthorizedDate",
            },{
				"ColumnName" 		: "Approved/Rejected Date",
				"BindingAttribute" 	: "SampledDate"
			} 
           ]
        };
        FINISHED_PROJECTION = {
            FinishedGoodKey: true,
            CustomerName: true,
            CustomerOrderNumber: true,
            CustomerOrderDate: true,
            ProductName: true,
            Quantity: true,
            Price: true,
            BatchNumber: true,
            DeliveryDate: true,
            ShippingRemarks: true,
            ShippingInstruction: true,
            ApprovedQuantity: true,
            RejectedQuantity: true,
            ConsumedQuantity: true,
            TotalQuantity: true,
            CreatedBy: true,
            ApprovedBy: true,
            ProductStatus: true,
            AuthorizedDate : true,
            SampledDate : true
        };
        sampleLabel = new sap.ui.commons.Label({
            text: ""
        });
        customerNameLabel = new sap.ui.commons.Label({
            text: "Customer Name:",
            required:true
        });
        customerNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Customer Name",
            editable: true,
            change : function(){
            	customerNameCombo.setValueState(sap.ui.core.ValueState.Success);
            }
        });
        customerOrderNumberLabel = new sap.ui.commons.Label({
            text: "Customer Order Number:",
            required:true,
        });
        customerOrderNumberCombo = new sap.ui.commons.TextField({
            tooltip: "Customer Order Number",
            editable: true,
            change: function() {
                customerOrderNumberflag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                	mbox("ERROR", "Customer Order Number", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (this.getValue().length > 16) {
                    mbox("ERROR", "Customer Order Number", "This field length should be less than or equal to 16 character ! ");
                } else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "Customer Order Number", ValidationMessages.ATA_0016_EMPTY);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    customerOrderNumberflag = true;
                }
            }
        });
        productNameLabel = new sap.ui.commons.Label({
            text: "Product Name:",
            required : true
        });
        productNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Product Name",
            editable: true
        });
        customerOrderDateLabel = new sap.ui.commons.Label({
            text: "Customer Order Date:",
            required : true
        });
       
        var data = {
            dateValueCustomerOrder: new Date(),
            dateValueDeliveryDate: new Date()
        };
        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);
        customerOrderDateLabel = new sap.ui.commons.Label({
            text: "Customer Order Date:",
            required:true,
            labelFor: "customerOrderDateText"
        });
        var CustomerDateValidation = new Date();
        CustomerDateValidation.setDate(CustomerDateValidation.getDate());
        customerOrderDateText = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValueManufactured",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                    pattern: "yyyy-MM-dd"
                }, {
                    maximum: CustomerDateValidation
                })
            }
        }).setTooltip("Select Manufactured Date");
        customerOrderDateText.attachChange(function(oEvent) {
        	customerFlag = false;
            if (oEvent.getParameter("invalidValue")) {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Customer Order Date", "Please select correct Date !");
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Success);
                customerFlag = true;
            }
        });
        //delivery
        var DeliveryDateValidation = new Date();
        DeliveryDateValidation.setDate(DeliveryDateValidation.getDate() - 1);
        deliveryDateLabel = new sap.ui.commons.Label({
            text: "Delivery Date:",
            required:true,
            labelFor: "deliveryDateText"
        });
        // this variable is use to select part created Date.
        deliveryDateText = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValueExpiry",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                        pattern: "yyyy-MM-dd"
                    }
                 
                )
            }
        }).setTooltip("Select Expiry Date1");
        deliveryDateText.attachChange(function(oEvent) {
        	deliveryFlag = false;
            if (oEvent.getParameter("invalidValue")) {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Delivery Date", "Please select correct Date!");
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Success);
                deliveryFlag = true;
            }
        });
        plannedQtyLabel = new sap.ui.commons.Label({
            text: "Product Quantity:"
            
        });
        plannedQtyText = new sap.ui.commons.TextField({
            editable: false,
            tooltip: "Product Quantity",
        });
        pricePerLabel = new sap.ui.commons.Label({
            text: "Price Per:",
            required:true
        });
        pricePerText = new sap.ui.commons.TextField({
        	change : function(){
        		
        	    priceFlag = false;
        		var currentValue = this.getValue(); 
        		
        		 //var regex = new RegExp(ValidationRegex.ATA_216_FLOAT);
        		//console.log("validation-->"+currentValue.match(/^((\d+$)|(\d{1,10}\.(?=\d{1,5})))/));
        		 if (this.getValue().trim() == '' || this.getValue().trim() == null) {
                    mbox("ERROR", "Price", ValidationMessages.ATA_0016_EMPTY);
                    this.setValueState(sap.ui.core.ValueState.Error);
                 }
        		 else if (!currentValue.match(ValidationRegex.ATA_216_FLOAT)) {
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Price", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                 }else if (this.getValue().length > ValidationLimits.ATA_188_QTY_MAX_LENGTH)  {
                 	mbox("ERROR", "Price", ValidationMessages.ATA_0133_QTY_LENGTH_MAX_ERROR);

                 } 
        		 else {
                	
                    this.setValueState(sap.ui.core.ValueState.Success);
                    priceFlag = true;
                }
        		//pricePerText.setValueState(sap.ui.core.ValueState.Success);
        	}
        });
        batchNumberLabel = new sap.ui.commons.Label({
            text: "Batch No:"
        });
        batchNumberText = new sap.ui.commons.DropdownBox({
            tooltip: "Batch No",
            editable: true
        });
        uomLabel = new sap.ui.commons.Label({
            text: ""
        });
      
        shippingRemarksLabel = new sap.ui.commons.Label({
            text: "Shipping Remarks:",
            required:true
        });
        shippingRemarksText = new sap.ui.commons.TextArea({
            tooltip: "Shipping Remarks",
            change : function(){
            	var currentValue = this.getValue();
            	
            	var shippingremark =  shippingRemarksText.getValue()
            	if(shippingremark != "" && shippingremark != null) {
            		shippingRemarksText.setValueState(sap.ui.core.ValueState.Success)
            	}
            	if (currentValue.length > ValidationLimits.ATA_186_REMARKS_MAX_LENGTH)  {
            		
            		mbox("ERROR", "Shipping Remarks", ValidationMessages.ATA_0132_REMARKS_LENGTH_MAX_ERROR);
            		shippingRemarksText.setValueState(sap.ui.core.ValueState.Error);
                    return false;
            	}
            }
            
        });
        shippingInformationLabel = new sap.ui.commons.Label({
            text: "Shipping Information:",
            required:true
        });
        shippingInformationText = new sap.ui.commons.TextArea({
            tooltip: "Shipping Information",
            change : function(){
            	var shippinginfo =  shippingInformationText.getValue()
            	if(shippinginfo != "" && shippinginfo != null) {
            		shippingInformationText.setValueState(sap.ui.core.ValueState.Success)
            	}
            	if ((shippingInformationText.getValue()).length > ValidationLimits.ATA_186_REMARKS_MAX_LENGTH)  {
            		
            		mbox("ERROR", "Shipping Information", ValidationMessages.ATA_0132_REMARKS_LENGTH_MAX_ERROR);
            		shippingInformationText.setValueState(sap.ui.core.ValueState.Error);
                    return false;
            	}
            }
        });
        var addWeighing = new sap.ui.commons.Button({
            text: "Create Product",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addweight
        });
        var approve = new sap.ui.commons.Button({
            text: "Authorize Product",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                esignValue = "UPDATE";
                addESignatureContents();
            }
        });
        var dispense = new sap.ui.commons.Button({
            text: "Deliver Product",
            enabled: false,
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                esignValue = "FINALUPDATE";
                addESignatureContents();
            }
        });
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                updatePDFQuery('reset');
                updatePDFQuery('update');
                var pdfData = 'Finished Material Master Storage';
                var dbdet = 'DeveloperPack';
                var dsdet = 'DeveloperPack';
                var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/pdfgen?';
                aUrl1 = addURLParams(aUrl1, 'flag', 'pdfgen');
                aUrl1 = addURLParams(aUrl1, 'pdfData', pdfData);
                aUrl1 = addURLParams(aUrl1, 'dbdet', dbdet);
                aUrl1 = addURLParams(aUrl1, 'dsdet', dsdet);
                console.log('PDF URL:', aUrl1);
                window.open(aUrl1);
            }
        });

        function updatePDFQuery(oper) {
            var param = '';
            var viewData = {};
            viewData.FormName = 'Finished Material Master Storage';
            viewData.QueryName = 'Finished Material Master Storage_Query';
            viewData.Operation = oper;
            viewData.paramVar = param;
            // start
            var problemUrl = '/'+schemaPackName+'/xsds/shopfloor/PDFQueryUpdate.xsjs?';
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                method: 'POST',
                url: problemUrl,
                contentType: "application/json",
                data: JSON.stringify(viewData),
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                async: false,
                success: function(response) {
                    console.log("Entered into Success " + response);
                },
                error: function(jqXHR, textStatus, errorThrown) {
                    if (jqXHR.responseText == undefined) {
                        oResult.setText('undefined value from server');
                    } else {
                        oResult.setText(jqXHR.responseText);
                    }
                }
            });
        }
        var finishedTable = new sap.ui.table.DataTable({
            visibleRowCount: 8,
            width: "1500px",
            selectionMode: sap.ui.table.SelectionMode.Single,
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        onInitLoad();
        onitDataLoad();
        onitBatchLoad();

        function onInitLoad() {
            var equiLoad = {};
            equiLoad.EntityName = "Customer";
            equiLoad.Projection = {
                CustomerName: true
            };
            equiLoad.schemaName = schemaPackName;
            equiLoad.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(equiLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(equip) {
                    console.log("sample", equip);
                    var obj = {};
                    obj.CustomerName = "Select";
                    equip.splice(0, 0, obj);
                    console.log("data is" + equip.join());
                    var customerTemplate = new sap.ui.core.ListItem({
                        text: "{customerFromPath>CustomerName}"
                    });
                    var customerModel = new sap.ui.model.json.JSONModel();
                    customerModel.setData({
                        customerPathRows: equip
                    });
                    sap.ui.getCore().setModel(customerModel, "customerFromPath");
                    customerNameCombo.bindItems("customerFromPath>/customerPathRows", customerTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function onitBatchLoad() {
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            onChangeLoad.EntityName = "RuntimeUnitStatus";
            onChangeLoad.Match = {
                Status: "Ready_To_Dispatch"
            };
            onChangeLoad.GroupBy = "PartName";
            onChangeLoad.Projection = {
                UnitKey: {
                    PartKey: {
                        PartName: true,
                        PartRevision: true
                    }
                }
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    for (var i = 0; i < returnValue.length; i++) {
                        removeDuplicateArray[removeDuplicateArray.length] = returnValue[i].UnitKey.PartKey.PartName + "__" + returnValue[i].UnitKey.PartKey.PartRevision
                    }
                    var removeValue = removingDuplicates(removeDuplicateArray)
                    productNameCombo.addItem(new sap.ui.core.ListItem({
                        text: "Select"
                    }));
                    for (var i = 0; i < removeValue.length; i++) {
                        productNameCombo.addItem(new sap.ui.core.ListItem({
                            text: removeValue[i]
                        }));
                    }
                    if (returnValue != null && returnValue.length > 0) {
                        try {
                            productNameCombo.setValue(returnValue[0].UnitKey.UnitNumber);
                            productNameCombo.fireChange(batchNumberText.getValue());
                        } catch (e) {
                            console.log("from", e);
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function removingDuplicates(arr) {
            var tmp = [];
            for (var i = 0; i < arr.length; i++) {
                if (tmp.indexOf(arr[i]) == -1) {
                    tmp.push(arr[i]);
                }
            }
            return tmp;
        }

        function onitDataLoad() {
            var finsihedweighingModel = new sap.ui.model.json.JSONModel();
            var equiLoad = {};
            equiLoad.EntityName = "FinishedGoodStore";
            equiLoad.Projection = FINISHED_PROJECTION;
            equiLoad.TimeZone = [{
                ColumnName: "CustomerOrderDate"
            }, {
                ColumnName: "DeliveryDate"
            }, {
                ColumnName: "AuthorizedDate"
            }, {
                ColumnName: "SampledDate"
            }];
            equiLoad.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            equiLoad.OrderBy = [{
                ColumnName: "FinishedGoodKey",
                Desc: true
            }];
            equiLoad.schemaName = schemaPackName;
            equiLoad.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(equiLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(equip) {
                    console.log("equip", equip);
                    finsihedweighingModel.setData({
                        rowvalue: equip,
                        weighingCols: weighingCols
                    });
                    finishedTable.setModel(finsihedweighingModel);
                    finishedTable.bindAggregation("columns", "/weighingCols/cols", function(sId, oContext) {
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
                    finishedTable.bindRows("/rowvalue");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }
        var eSignResponseTV = new sap.ui.commons.TextView();
        var weighingDialog = new sap.ui.commons.Dialog();
        weighingDialog.setKeepInWindow(true);
        weighingDialog.setWidth("500px");
        weighingDialog.setHeight("300px");
        weighingDialog.addButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        weighingDialog.setDefaultButton(buttonClose);
        var eSignUserLabel = new sap.ui.commons.Label({
            text: "User ID :",
            labelFor: "eSignUserTF"
        });
        eSignUserTF = new sap.ui.commons.TextField();
        var eSignPasswordLabel = new sap.ui.commons.Label({
            text: "Password :",
            labelFor: "eSignPasswordTF"
        });
        var eSignPasswordTF = new sap.ui.commons.PasswordField({
            change: function() {
                eSignButton.focus();
            }
        });
        var eSignButton = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Sign In"
        });
        var eSignPlannedQtyLabel = new sap.ui.commons.Label({
            text: "Approved Qty:",
            labelFor: "Approved Qty"
        });
        var eSignPlannedQty = new sap.ui.commons.TextField({
            enabled: false
        });
        var eSignWeighedQtyLabel = new sap.ui.commons.Label({
            text: "Weighed Qty:",
            labelFor: "Weighed Qty"
        });
        var eSignWeighedQty = new sap.ui.commons.TextField({
            change: function() {
                var plannedQtyFlag = true;
                plannedQtyFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.trim() == "") 
                	mbox("ERROR", "Weighed Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT))
                	mbox("ERROR", "Weighed Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    plannedQtyFlag = true;
                }
            }
        });
        var eSignDelivered = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Delivered"
        });
        eSignDelivered.attachPress(function() { 
            if (inputCheck()) {
                var createJSONData = {};
                var data = {};
                data.finishedGoodKey = finishedGoodKey;
                data.Status = "AUTHORIZED";
                data.contentValue = esignValue;
                data.weighedQty = parseFloat(eSignWeighedQty.getValue());
                createJSONData.JSONEntityData = data;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreateFinishedGoodsStore.xsjs",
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
                        onitDataLoad();
                        dispense.setEnabled(false);
                        weighingDialog.close();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) 
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please Check All the Fields");
            }
        });

        function inputCheck() {
            var plannedQty = parseFloat(eSignPlannedQty.getValue());
            var weighingQty = parseFloat(eSignWeighedQty.getValue());
            if (eSignWeighedQty.getValue() === null && eSignWeighedQty.getValue() === "" || eSignWeighedQty.getValue() == 0) {
                eSignResponseTV.setText("Weighed Qty must not be Zero or Empty");
                return false;
            }
            if (!eSignWeighedQty.getValue().match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                mbox("ERROR", "Weighed Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                return false;
            }
            if (weighingQty > plannedQty) {
                eSignResponseTV.setText("Less than or Equal to Approved Quantity");
                eSignWeighedQty.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        eSignButton.attachPress(function() {
            var eSignData = {};
            var userid = eSignUserTF.getValue();
            var password = eSignPasswordTF.getValue();
            if (userid == '') {
                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
            } else {
                if (password == '') {
                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                } else {
                    eSignData.UserId = userid;
                    eSignData.Password = password;
                    eSignData.ESign = true;
                    eSignData.schemaName = schemaPackName;
                    eSignData.cdsName    = cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/login/loginService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(eSignData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            console.log("Result==>", response);
                            console.log("Esign Respose: ", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                            if (typeof response === "undefined") {
                                eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                console.log("Soming went wrong...Check with Administrator");
                            } else {
                                if (response === "loginSuccess") {
                                    eSignResponseTV.setText("Esign Respose1: " + response);
                                    if (esignValue == "UPDATE") {
                                        var createJSONData = {};
                                        var data = {};
                                        data.finishedGoodKey = finishedGoodKey;
                                        data.Status = "AUTHORIZED";
                                        data.authorizedBy = userid;
                                        data.contentValue = esignValue;
                                        createJSONData.JSONEntityData = data;
                                        createJSONData.schemaName = schemaPackName;
                                        createJSONData.cdsName    = cdsName;
                                        $.ajax({
                                            type: "POST",
                                            url: "/"+schemaPackName+"/xsds/shopfloor/CreateFinishedGoodsStore.xsjs",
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
                                                onitDataLoad();
                                                approve.setEnabled(false);
                                            },
                                            error: function(response) {
                                                console.log("Request Failed==>", response);
                                                if (response.responseText.indexOf('<html>') == -1)
                                                	ServerResponse.setText(JSON.stringify(response.responseText));
                                                else ServerResponse.setText("Invalid Service Name");
                                            },
                                        });
                                        weighingDialog.close();
                                    } else {
                                        eSignPlannedQty.setValue("");
                                        eSignWeighedQty.setValue("");
                                        unitDialogLayout.removeAllRows();
                                        unitDialogLayout.createRow(eSignPlannedQtyLabel, eSignPlannedQty);
                                        unitDialogLayout.createRow(eSignWeighedQtyLabel, eSignWeighedQty);
                                        unitDialogLayout.createRow(eSignDelivered);
                                        var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
                                        unitDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
                                        eSignPlannedQty.setValue(totalQty);
                                    }
                                } else {
                                    eSignResponseTV.setText("Esign Respose: " + response);
                                }
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                        },
                    });
                }
            }
        });
        approve.setEnabled(false);
        var unitDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '490px',
            columns: 3,
            widths: ['150px', '160px', '180px']
        });
        weighingDialog.addContent(unitDialogLayout);
        var batchDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 3,
            widths: ['200px', '200px', ]
        });
        var unitbuttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        var batchPrintTV = new sap.ui.commons.TextView();
        var batchDialog = new sap.ui.commons.Dialog();
        batchDialog.setKeepInWindow(true);
        batchDialog.setWidth("500px");
        batchDialog.setHeight("300px");
        batchDialog.addButton(unitbuttonClose);
        batchDialog.setDefaultButton(unitbuttonClose);

        function batchPrint() {
            console.log("Hi", arraybatch);
            batchPrintTV.setText("finishedGoodKey:    " + arraybatch[0] + "\n" + "BatchNo:       " + arraybatch[1] + "\n" + "BomName:       " + arraybatch[2] + "\n" + "BomItemName:   " + arraybatch[3] + "\n" + "IngredientName:" + arraybatch[4] + "\n" + "RecommendedWeight:" + arraybatch[5] + "\n" + "EquipmentName: " + arraybatch[6] + "\n" + "OperatorName:  " + arraybatch[7] + "\n");
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            batchDialogLayout.createRow(eSignResponseCell.addContent(batchPrintTV));
            batchDialog.addContent(batchDialogLayout);
            batchDialog.open();
        }

        function addApproval() {
            addESignatureContents();
        }

        function addESignatureContents() {
            unitDialogLayout.removeAllRows();
            eSignUserTF.setValue("");
            eSignPasswordTF.setValue("");
            eSignResponseTV.setText("");
            weighingDialog.setTitle("Electronic Signature Required");
            weighingDialog.setModal(true);
            unitDialogLayout.createRow(eSignUserLabel, eSignUserTF);
            unitDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
            unitDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton);
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            unitDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
            weighingDialog.open();
        }

        function addweight() {
            if (InputField()) {
                var weighingData = {};
                var createJSONData = {};
                weighingData.ContextId = CONTEXT_OBJECT.EmployeeName;
                weighingData.batchNo = batchNumberText.getValue();
                weighingData.customerName = customerNameCombo.getValue();
                weighingData.customerOrderNumber = customerOrderNumberCombo.getValue();
                weighingData.customerOrderDate = customerOrderDateText.getValue();
                weighingData.Quantity = plannedQtyText.getValue();
                weighingData.deliveryDate = deliveryDateText.getValue();
                weighingData.price = parseFloat(pricePerText.getValue());
                weighingData.shippingRemarks = shippingRemarksText.getValue();
                weighingData.shippingInformation = shippingInformationText.getValue();
                weighingData.partNumber = productNameCombo.getValue();
                weighingData.contentValue = "NEW";
                createJSONData.JSONEntityData = weighingData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/CreateFinishedGoodsStore.xsjs",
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
                        finishedTable.clearSelection();
                        ServerResponse.setText(data);
                        ClearAll();
                        batchNumberText.removeAllItems();
                        onitDataLoad();
                        productNameCombo.fireChange(batchNumberText.getValue());
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
            }
        }

        function InputField() {
            var customerDate = customerOrderDateText.getValue().substring(0, 10);
            var deliveryDate = deliveryDateText.getValue().substring(0, 10);
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            var pickerDate = new Date(deliveryDateText.getValue());
            pickerDate.setHours(0, 0, 0, 0);
            if (pickerDate < today) {
                mbox("ERROR", "Delivery Date", "Please Select Valid Date!!!");
                return false;
            } else if (productNameCombo.getValue() == "Select") {
                mbox("ERROR", "Product Name", " Please Select the Product Name");
                productNameCombo.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (pricePerText.getValue().trim() == '' || pricePerText.getValue().trim() == null || pricePerText.getValue().trim() == undefined) {
                mbox("ERROR", "Price", "Please Enter the Price field ! ");
                pricePerText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (pricePerText.getValue().length > ValidationLimits.ATA_188_QTY_MAX_LENGTH)  {
             	mbox("ERROR", "Price", ValidationMessages.ATA_0133_QTY_LENGTH_MAX_ERROR);

            }
            else if (customerNameCombo.getValue() == "Select") {
                mbox("ERROR", "Customer Name", " Please Select the Customer Name");
                customerNameCombo.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (batchNumberText.getValue().trim() == '' || batchNumberText.getValue().trim() == null) {
                mbox("ERROR", "Batch Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (customerNameCombo.getValue().trim() == '' || customerNameCombo.getValue().trim() == null) {
                mbox("ERROR", "Customer Name", ValidationMessages.ATA_0016_EMPTY);
                
                return false;
            } else if (customerOrderNumberCombo.getValue().trim() == '' || customerOrderNumberCombo.getValue().trim() == null) {
                mbox("ERROR", "Customer Order Number", ValidationMessages.ATA_0016_EMPTY);
                customerOrderNumberCombo.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            else if (!customerOrderNumberflag) {
                mbox("ERROR", "Customer Order Number", "Please Enter the Customer Order Number");
                return false;
            } else if (customerOrderDateText.getValue().trim() == '' || customerOrderDateText.getValue().trim() == null) {
                mbox("ERROR", "Customer Order Date", ValidationMessages.ATA_0016_EMPTY);
                customerOrderDateText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            } else if (!customerFlag) {
                mbox("ERROR", "Customer Order Date", "Invalid CustomerOrder Date");
            	return false;
            }
            else if (plannedQtyText.getValue().trim() == '' || plannedQtyText.getValue().trim() == null) {
                mbox("ERROR", "Product Quantity", "Please Enter The Product Quantity");
                return false;
            }else if (deliveryDateText.getValue().trim() == '' || deliveryDateText.getValue().trim() == null) {
                mbox("ERROR", "Delivery Date", ValidationMessages.ATA_0016_EMPTY);
                deliveryDateText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }else if (!deliveryFlag) {
                mbox("ERROR", "Delivery Date", "Invalid Delivery Date");
        		return false;
            }
            else if (parseFloat(pricePerText.getValue()) <= 0) {
                mbox("ERROR", "Price Per Kg", "Please Enter Greater than Zero");
                return false;
            } else if (shippingRemarksText.getValue().trim() == null || shippingRemarksText.getValue().trim() == '') {
                mbox("ERROR", "Shipping Remarks", ValidationMessages.ATA_0016_EMPTY);
                shippingRemarksText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }else if ((shippingRemarksText.getValue()).length > ValidationLimits.ATA_186_REMARKS_MAX_LENGTH)  {
        		
        		mbox("ERROR", "Shipping Remarks", ValidationMessages.ATA_0132_REMARKS_LENGTH_MAX_ERROR);
        		shippingRemarksText.setValueState(sap.ui.core.ValueState.Error);
                return false;
        	} 
            else if (shippingInformationText.getValue().trim() == null || shippingInformationText.getValue().trim() == '') {
                mbox("ERROR", "Shipping Information", ValidationMessages.ATA_0016_EMPTY);
                shippingInformationText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            else if ((shippingInformationText.getValue()).length > ValidationLimits.ATA_186_REMARKS_MAX_LENGTH)  {
        		
        		mbox("ERROR", "Shipping Information", ValidationMessages.ATA_0132_REMARKS_LENGTH_MAX_ERROR);
        		shippingRemarksText.setValueState(sap.ui.core.ValueState.Error);
                return false;
        	} 
            if (!pricePerText.getValue().match(ValidationRegex.ATA_216_FLOAT)) {
                mbox("ERROR", "Price Per", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                return false;
            }
             
            if (!deliveryDateText.getValue().match(ValidationRegex.ATA_212_DATED)) {
                mbox("ERROR", "DeliveryDate", "Invalid Delivery Date");
                return false;
            }
            if (!customerOrderDateText.getValue().match(ValidationRegex.ATA_212_DATED)) {
                mbox("ERROR", "DeliveryDate", "Invalid CustomerOrder Date");
                return false;
            }
            var priceLengthCheck = [];
            priceLengthCheck = pricePerText.getValue().split(".");
            if (priceLengthCheck[0].length > 7) {
                mbox("ERROR", "Price Per ", "Please Enter the limited length eg:1234567.123 !");
                return false;
            }
            if (priceLengthCheck[1] != undefined) {
                if (priceLengthCheck[1].length > 3) {
                    mbox("ERROR", "Price Per ", "Please Enter the limited length eg:1234567.123 !");
                    return false;
                }
            }
            if (deliveryDate < customerDate) {
                mbox("ERROR", "CustomerOrder Date & Delivery Date", "Invalid CustomerOrder Date & Delivery Date");
                return false;
            }
            pricePerText.setValueState(sap.ui.core.ValueState.Success);
            return true;
        }
        productNameCombo.attachChange(function() {
        	if(productNameCombo.getValue() != 'Select' && productNameCombo.getValue()!= 'undefined' && productNameCombo.getValue()!= null && productNameCombo.getValue() != '') {
        		productNameCombo.setValueState(sap.ui.core.ValueState.Success)
        		
        	}
            clearAllfields();
            ServerResponse.setText('');
            var productCombo = productNameCombo.getValue().split("__");
            var onChangeLoad = {};
            onChangeLoad.EntityName = "RuntimeUnitStatus";
            onChangeLoad.Match = {
                Status: "Ready_To_Dispatch",
                UnitKey: {
                    PartKey: {
                        PartName: productCombo[0],
                        PartRevision: productCombo[1]
                    }
                }
            };
            onChangeLoad.Projection = {
                UnitKey: {
                    UnitNumber: true,
                    PartKey: {
                        UOM: true
                    }
                },
                QtyCreated: true
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    var receivingbatchTemplate = new sap.ui.core.ListItem({
                        text: "{receivingbatchFromPath>UnitKey/UnitNumber}"
                    });
                    var batchItemModel = new sap.ui.model.json.JSONModel();
                    batchItemModel.setData({
                        batchItemPathRows: returnValue
                    });
                    sap.ui.getCore().setModel(batchItemModel, "receivingbatchFromPath");
                    batchNumberText.bindItems("receivingbatchFromPath>/batchItemPathRows", receivingbatchTemplate);
                    if (returnValue.length > 0) {
                        try {
                            plannedQtyText.setValue(returnValue[0].QtyCreated);
                            pricePerLabel.setText("Price Per(" + returnValue[0].UnitKey.PartKey.UOM + "):");
                            batchNumberText.setValue(returnValue[0].UnitKey.UnitNumber);
                        } catch (e) {
                            console.log("from", e);
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        });
        batchNumberText.attachChange(function() {
            addWeighing.setEnabled(true);
            Refresh();
            var productCombo = productNameCombo.getValue().split("__");
            var onChangeLoad = {};
            onChangeLoad.EntityName = "RuntimeUnitStatus";
            onChangeLoad.Match = {
                Status: "Ready_To_Dispatch",
                UnitKey: {
                    PartKey: {
                        PartName: productCombo[0],
                        PartRevision: productCombo[1]
                    },
                    UnitNumber: batchNumberText.getValue()
                }
            };
          
            onChangeLoad.Projection = {
                UnitKey: {
                    PartKey: {
                        UOM: true
                    }
                },
                QtyCreated: true
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    plannedQtyText.setValue(returnValue[0].QtyCreated);
                    pricePerLabel.setText("Price Per(" + returnValue[0].UnitKey.PartKey.UOM + "):");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        });
        finishedTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = finishedTable.getModel();
            var status = data.getProperty("ProductStatus", selectedRowIndex);
            if (status == "APPROVED") {
                approve.setEnabled(true);
                dispense.setEnabled(false);
                finishedGoodKey = data.getProperty("FinishedGoodKey", selectedRowIndex);
              
            } else if (status == "AUTHORIZED") {
                approve.setEnabled(false);
                dispense.setEnabled(true);
                addWeighing.setEnabled(false);
                finishedGoodKey = data.getProperty("FinishedGoodKey", selectedRowIndex);
                approvedQty = data.getProperty("ApprovedQuantity", selectedRowIndex);
                totalQty = data.getProperty("TotalQuantity", selectedRowIndex);
            } else {
                approve.setEnabled(false);
                dispense.setEnabled(false);
                finishedGoodKey = null;
                approvedQty = null;
                totalQty    = null;
            }
        });

        function clearAllfields() {
            batchNumberText.setValue("");
            pricePerText.setValue("");
            customerNameCombo.setValue("");
            customerOrderNumberCombo.setValue("");
            customerOrderDateText.setValue("");
            deliveryDateText.setValue("");
            shippingRemarksText.setValue("");
            shippingInformationText.setValue("");
        }

        function Refresh() {
            customerNameCombo.setValue("");
            customerOrderNumberCombo.setValue("");
            customerOrderDateText.setValue("");
            deliveryDateText.setValue("");
            shippingRemarksText.setValue("");
            shippingInformationText.setValue("");
        }

        function ClearAll() {
            productNameCombo.setValue("");
            pricePerText.setValue("");
            customerNameCombo.setValue("");
            customerOrderNumberCombo.setValue("");
            deliveryDateText.setValue("");
            customerOrderDateText.setValue("");
            shippingRemarksText.setValue("");
            shippingInformationText.setValue("");
            plannedQtyText.setValue("");
        }
        layoutUnit1.createRow(productNameLabel, productNameCombo, batchNumberLabel, batchNumberText);
        layoutUnit1.createRow(plannedQtyLabel, plannedQtyText, pricePerLabel, pricePerText);
        layoutUnit1.createRow(customerNameLabel, customerNameCombo, customerOrderNumberLabel, customerOrderNumberCombo);
        layoutUnit1.createRow(customerOrderDateLabel, customerOrderDateText, deliveryDateLabel, deliveryDateText);
        layoutUnit1.createRow(shippingRemarksLabel, shippingRemarksText, shippingInformationLabel, shippingInformationText);
        layoutUnit1.createRow(sampleLabel, addWeighing, approve, dispense, pdfButton);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(ServerResponse);
        layoutUnit1.createRow(serverResponseMLC);
        var panel = new sap.ui.commons.Panel();
        panel.setTitle(new sap.ui.core.Title({
            text: "Finished Goods Store Table"
        }));
        panel.removeAllContent();
        panel.addContent(finishedTable);
        var selectedListBoxMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC1.setColSpan(6);
        selectedListBoxMLC1.addContent(panel);
        layoutUnit1.createRow(selectedListBoxMLC1);
        return layoutUnit1;
    }
});