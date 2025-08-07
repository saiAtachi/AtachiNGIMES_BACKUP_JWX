Array.prototype.removeValue = function(name, value) {
    var array = $.map(this, function(v, i) {
        return v["ConfigurationAttribute"][name] !== value ? null : v;
    });
    this.length = 0; // clear original array
    this.push.apply(this, array); // push all elements except the one we want
};
sap.ui.jsview("com.atachi.base.shopfloor.FBPTagData", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.FBPTagData";
    },
    createContent: function(oController) {
        console.log('shopfloorobjectKeyGlobal:', shopfloorKeyGlobal);
        console.log('TabSelect:', iTabStrip.getTabs());
        var existItems = [];
        var Currentviewname = null;
        var availableListBox;
        availableListBox = new sap.ui.commons.ListBox();
        var selectedListBox;;
        selectedListBox = new sap.ui.commons.ListBox();
        availableListBox.setWidth("160px");
        availableListBox.setHeight("205px");
        availableListBox.scrollToIndex(1);
        availableListBox.setAllowMultiSelect(true);
        selectedListBox.setWidth("160px");
        selectedListBox.setHeight("205px");
        selectedListBox.scrollToIndex(1);
        selectedListBox.setAllowMultiSelect(true);
        availableListBox.removeAllItems();
        selectedListBox.removeAllItems();
        itemResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var configEditLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1080px',
            columns: 3,
            widths: ['460px', '380px', '220px']
        });
        var nonStandardLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '325px',
            columns: 2,
            widths: ['100px', '220px']
        });
        var listBoxLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '510px',
            columns: 3,
            widths: ['165px', '65px', '165px']
        });
        var TagLimitLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '120px'
        });
        var TagLimitLayout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '120px'
        });
        var TagLimitLayout3 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '120px'
        });
        var TagLimitLayout4 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '120px'
        });
        var TagMainLimitLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '800px',
            columns: 3,
            widths: ['130px', '80px', '130px']
        });
        var RPMDryLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1080px',
            columns: 3,
            widths: ['360px', '360px', '360px']
        });
        var DryingFBPTextView = new sap.ui.commons.TextView({
            text: "Drying FBP ",
            tooltip: "DryMixing",
            wrapping: false,
            width: "380px",
            textAlign: sap.ui.core.TextAlign.Left,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lable-text");
        var RPMDryLayoutLLLabel = new sap.ui.commons.Label({
            text: "RPM:",
            height: "200px"
        });
        var TagValue1 = new sap.ui.commons.Button({
            width: "360px",
            height: "200px",
        }).addStyleClass("furnaceButton");
        var TagValueTest = new sap.ui.commons.Button({
            width: "360px",
            height: "200px",
            style: sap.ui.commons.ButtonStyle.Emph
        }).addStyleClass("button-3d");
        var TagValueWGAM = new sap.ui.commons.Button({
            width: "360px",
            height: "200px",
            style: sap.ui.commons.ButtonStyle.Emph
        }).addStyleClass("button-3d");
        var TagValueWGAMHigh = new sap.ui.commons.Button({
            width: "360px",
            height: "200px",
            style: sap.ui.commons.ButtonStyle.Emph
        }).addStyleClass("button-3d");
        var ChapperOnButton = new sap.ui.commons.Button({
            width: "215px",
            height: "200px",
        });
        var ChapperOffButton = new sap.ui.commons.Button({
            width: "215px",
            height: "200px",
        });
        var TagValue1Label = new sap.ui.commons.Label({
            labelFor: "TagValue1",
        });
        var TagValue2 = new sap.ui.commons.Button({
            width: "360px",
            height: "200px"
        });
        var TagValue2Label = new sap.ui.commons.Label({
            labelFor: "TagValue2",
        });
        var TagValue3 = new sap.ui.commons.Button({
            width: "360px",
            height: "200px"
        });
        var TagValue3Label = new sap.ui.commons.Label({
            labelFor: "TagValue2",
        });
        var TagValue4 = new sap.ui.commons.Button({
            width: "360px",
            height: "200px"
        });
        var TagValue4Label = new sap.ui.commons.Label({
            labelFor: "TagValue2",
        });
        var TagValue1LLLabel = new sap.ui.commons.Label({
            text: "LL:"
        });
        var TagValue1LLLabelValue = new sap.ui.commons.Label({
        });
        var TagValue1ULLabel = new sap.ui.commons.Label({
            text: "UL:"
        });
        var TagValue1ULLabelValue = new sap.ui.commons.Label({
        });
        var TagValue2LLLabel = new sap.ui.commons.Label({
            text: "LL:"
        });
        var TagValue2LLLabelValue = new sap.ui.commons.Label({
        });
        var TagValue2ULLabel = new sap.ui.commons.Label({
            text: "UL:"
        });
        var TagValue2ULLabelValue = new sap.ui.commons.Label({
        });
        var TagValue3LLLabel = new sap.ui.commons.Label({
            text: "LL:"
        });
        var TagValue3LLLabelValue = new sap.ui.commons.Label({
        });
        var TagValue3ULLabel = new sap.ui.commons.Label({
            text: "UL:"
        });
        var TagValue3ULLabelValue = new sap.ui.commons.Label({
        });
        var TagValue4LLLabel = new sap.ui.commons.Label({
            text: "LL:"
        });
        var TagValue4LLLabelValue = new sap.ui.commons.Label({
        });
        var TagValue4ULLabel = new sap.ui.commons.Label({
            text: "UL"
        });
        var TagValue4ULLabelValue = new sap.ui.commons.Label({
        });
        var addItemsButton = new sap.ui.commons.Button({
            press: addItemsToList,
        });
        addItemsButton.addStyleClass("tallButton");
        addItemsButton.setIcon("images/right_one.jpg");
        var addAllItemsButton = new sap.ui.commons.Button({
            press: addItemsToListAll,
        });
        addAllItemsButton.addStyleClass("tallButton");
        addAllItemsButton.setIcon("images/right_all.jpg");
        loadTagName()

        function addItemsToListAll() {
            processItems(availableListBox.getItems(), "MANUAL");
        }

        function addItemsToList() {
                processItems(availableListBox.getSelectedItems(), "MANUAL");
            }
        function processItems(items, condition) {
                var itemString = "";
                var SelectedData = selectedListBox.getItems()
                var totalSelectedData = SelectedData.length + items.length
                if (totalSelectedData < 5 || condition == "AUTO") {
                    var existingItems = selectedListBox.getItems();
                    for (index = 0; index < items.length; index++) {
                        var TagValuedata = [];
                        if (items[index].getText() != "") itemString = items[index].getText();
                        if (condition == "MANUAL") {
                            availableListBox.removeItem(items[index]);
                            selectedListBox.addItem(new sap.ui.core.ListItem({
                                text: itemString
                            }));
                            console.log('processall:', items[index].getText())
                        }
                        displaytagValueData(itemString);
                    }
                }
            }
        function displaytagValueData(itemString) {
            displayLLUL(itemString)
            var viewData = {};
            viewData.EntityName = "KepwarePLCTagValue";
            viewData.Condition = [{
                ColumnName: "TagName",
                Value: itemString
            }];
            viewData.Projection = {
                TagValue: true,
                last_Modified_time: true
            };
            viewData.OrderBy = [{
                ColumnName: "last_Modified_time",
                Desc: true
            }];

            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;

            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length > 0) {
                        console.log('configEditLayoutrows:', configEditLayout)
                        console.log('TagValue:', data[0].TagValue)
                        console.log('itemString:', itemString);
                        if (TagValue1Label.getText() == null || TagValue1Label.getText() == "" || TagValue1Label.getText() == itemString) {
                            TagValue1.setText(data[0].TagValue);
                            TagValue1Label.setText(itemString)
                            TagValue1Label.setDesign(sap.ui.commons.LabelDesign.Bold);
                            if (data[0].TagValue < parseFloat(TagValue1LLLabelValue.getText()) || data[0].TagValue > parseFloat(TagValue1ULLabelValue.getText())) {
                                TagValue1.removeStyleClass("furnaceButton");
                                TagValue1.addStyleClass("furnaceButtonMax");
                                var Tagvalue = data[0].TagValue;
                                sendEmail(itemString, Tagvalue)
                                if (data[0].TagValue < parseFloat(300)) {
                                    console.log("data[0].TagValue" + data[0].TagValue)
                                    TagValueTest.setIcon("images/RPM401.png");
                                } else if (data[0].TagValue > 300) {
                                    TagValueTest.setIcon("images/RPM-80.png");
                                } else {
                                    TagValueTest.setText("00")
                                }
                            } else {
                                TagValue1.removeStyleClass("furnaceButtonMax");
                                TagValue1.addStyleClass("furnaceButton");
                                if (data[0].TagValue < parseFloat(300)) {
                                    console.log("data[0].TagValue" + data[0].TagValue)
                                    TagValueTest.setIcon("images/RPM401.png");
                                } else if (data[0].TagValue > 300) {
                                    TagValueTest.setIcon("images/RPM-80.png");
                                } else {
                                    TagValueTest.setText("00")
                                }
                            }
                            var TagValue = data[0].TagValue;
                            var LLlimit = TagValue1LLLabelValue.getText()
                            var ULlimit = TagValue1ULLabelValue.getText()
                            var TagName = itemString
                            smsTagvaluesinsert(TagName, LLlimit, ULlimit, TagValue, "Add/Update")
                        } else if (TagValue2Label.getText() == null || TagValue2Label.getText() == "" || TagValue2Label.getText() == itemString) {
                            TagValue2.setText(data[0].TagValue);
                            TagValue2Label.setText(itemString)
                            TagValue2Label.setDesign(sap.ui.commons.LabelDesign.Bold);
                            if (data[0].TagValue < parseFloat(TagValue2LLLabelValue.getText()) || data[0].TagValue > parseFloat(TagValue2ULLabelValue.getText())) {
                                TagValue2.removeStyleClass("furnaceButton");
                                TagValue2.addStyleClass("furnaceButtonMax");
                                var Tagvalue = data[0].TagValue;
                                sendEmail(itemString, Tagvalue)
                                if (data[0].TagValue < parseFloat(40)) {
                                    console.log("data[0].TagValue" + data[0].TagValue)
                                    TagValueWGAM.setIcon("images/RPM401.png")
                                    ChapperOnButton.setIcon("images/ChopperOff2.png");
                                } else if (data[0].TagValue > 40) {
                                    TagValueWGAM.setIcon("images/RPM-80.png")
                                    ChapperOnButton.setIcon("images/ChopperOff2.png");
                                } else {
                                    TagValueWGAM.setText("00")
                                }
                            } else {
                                TagValue2.removeStyleClass("furnaceButtonMax");
                                TagValue2.addStyleClass("furnaceButton");
                                if (data[0].TagValue < parseFloat(40)) {
                                    console.log("data[0].TagValue" + data[0].TagValue)
                                    TagValueWGAM.setIcon("images/RPM401.png")
                                    ChapperOnButton.setIcon("images/ChopperOff2.png");
                                } else if (data[0].TagValue > 40) {
                                    TagValueWGAM.setIcon("images/RPM-80.png")
                                    ChapperOnButton.setIcon("images/ChopperOff2.png");
                                } else {
                                    TagValueWGAM.setText("00")
                                }
                            }
                            var TagValue = data[0].TagValue;
                            var LLlimit = TagValue2LLLabelValue.getText()
                            var ULlimit = TagValue2ULLabelValue.getText()
                            var TagName = itemString
                            smsTagvaluesinsert(TagName, LLlimit, ULlimit, TagValue, "Add/Update")
                        } else if (TagValue3Label.getText() == null || TagValue3Label.getText() == "" || TagValue3Label.getText() == itemString) {
                            TagValue3.setText(data[0].TagValue);
                            TagValue3Label.setText(itemString);
                            TagValue3Label.setDesign(sap.ui.commons.LabelDesign.Bold);
                            if (data[0].TagValue < parseFloat(TagValue3LLLabelValue.getText()) || data[0].TagValue > parseFloat(TagValue3ULLabelValue.getText())) {
                                TagValue3.removeStyleClass("furnaceButton");
                                TagValue3.addStyleClass("furnaceButtonMax");
                                var Tagvalue = data[0].TagValue;
                                sendEmail(itemString, Tagvalue)
                                if (data[0].TagValue > 80 && data[0].TagValue < 1350) {
                                    TagValueWGAMHigh.setIcon("images/RPM80.png");
                                    ChapperOffButton.setIcon("images/ChopperOn1.png");
                                } else if (data[0].TagValue > 1350) {
                                    TagValueWGAMHigh.setIcon("images/RPM1350-2.png");
                                    ChapperOffButton.setIcon("images/ChopperOn1.png");
                                } else {
                                    TagValueWGAMHigh.setText("00")
                                }
                            } else {
                                TagValue3.removeStyleClass("furnaceButtonMax");
                                TagValue3.addStyleClass("furnaceButton");
                                if (data[0].TagValue > 80 && data[0].TagValue < 1350) {
                                    console.log("data[0].TagValue" + data[0].TagValue);
                                    TagValueWGAMHigh.setIcon("images/RPM80.png");
                                    ChapperOffButton.setIcon("images/ChopperOn1.png");
                                } else if (data[0].TagValue > 1350) {
                                    TagValueWGAMHigh.setText("1350");
                                    TagValueWGAMHigh.setIcon("images/RPM1350-2.png")
                                    ChapperOffButton.setIcon("images/ChopperOn1.png");
                                } else {
                                    TagValueWGAMHigh.setText("00")
                                }
                            }
                            var TagValue = data[0].TagValue;
                            var LLlimit = TagValue3LLLabelValue.getText()
                            var ULlimit = TagValue3ULLabelValue.getText()
                            var TagName = itemString
                            smsTagvaluesinsert(TagName, LLlimit, ULlimit, TagValue, "Add/Update")
                        } else {
                            TagValue4.setText(data[0].TagValue);
                            TagValue4Label.setText(itemString);
                            TagValue4Label.setDesign(sap.ui.commons.LabelDesign.Bold);
                            if (data[0].TagValue < parseFloat(TagValue4LLLabelValue.getText()) || data[0].TagValue > parseFloat(TagValue4ULLabelValue.getText())) {
                                TagValue4.addStyleClass("furnaceButton");
                                TagValue4.addStyleClass("furnaceButtonMax");
                                var Tagvalue = data[0].TagValue;
                                sendEmail(itemString, Tagvalue)
                            } else {
                                TagValue4.removeStyleClass("furnaceButtonMax");
                                TagValue4.addStyleClass("furnaceForm");
                                TagValue4.addStyleClass("furnaceButton");
                            }
                            var TagValue = data[0].TagValue;
                            var LLlimit = TagValue4LLLabelValue.getText()
                            var ULlimit = TagValue4ULLabelValue.getText()
                            var TagName = itemString
                            smsTagvaluesinsert(TagName, LLlimit, ULlimit, TagValue, "Add/Update")
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                },
            })
        }

        function displayLLUL(itemString) {
            var viewData = {};
            viewData.EntityName = "KepwarePLCFieldData";
            viewData.Condition = [{
                ColumnName: "TagName",
                Value: itemString
            }];
            viewData.Projection = {
                LowerLimit: true,
                UpperLimit: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length > 0) {
                        if (TagValue1Label.getText() == null || TagValue1Label.getText() == "" || TagValue1Label.getText() == itemString) {
                            TagValue1LLLabelValue.setText(data[0].LowerLimit);
                            TagValue1ULLabelValue.setText(data[0].UpperLimit);
                        } else if (TagValue2Label.getText() == null || TagValue2Label.getText() == "" || TagValue2Label.getText() == itemString) {
                            TagValue2LLLabelValue.setText(data[0].LowerLimit);
                            TagValue2ULLabelValue.setText(data[0].UpperLimit);
                        } else if (TagValue3Label.getText() == null || TagValue3Label.getText() == "" || TagValue3Label.getText() == itemString) {
                            TagValue3LLLabelValue.setText(data[0].LowerLimit);
                            TagValue3ULLabelValue.setText(data[0].UpperLimit);
                        } else {
                            TagValue4LLLabelValue.setText(data[0].LowerLimit);
                            TagValue4ULLabelValue.setText(data[0].UpperLimit);
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                },
            })
        }

        function smsTagvaluesinsert(TagName, LLlimit, ULlimit, TagValue, action) {
            var PLCTagSmsData = {};
            PLCTagSmsData.TagName = TagName;
            PLCTagSmsData.LowerLimit = LLlimit;
            PLCTagSmsData.UpperLimit = ULlimit;
            PLCTagSmsData.TagValue = TagValue;
            PLCTagSmsData.action = action
            PLCTagSmsData.schemaName = schemaPackName;
            PLCTagSmsData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/NodeRed/NodeRedPLCTagSMSDataInsert.xsjs",
                contentType: "application/json",
                data: JSON.stringify(PLCTagSmsData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    ServerResponse.setText("Object Saved Successfully");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function sendEmail(itemString, Tagvalue) {
            console.log("in sendEmail()......");
            var emailBody = "Dear Sir," + '%0A';
            emailBody = emailBody + '%0A' + "Tag value crossed Limits ::" + Tagvalue;
            emailBody = emailBody + '%0A' + '%0A' + "Regards,";
            emailBody = emailBody + '%0A' + "NGIMES";
            var emailsubject = "Tag Name : :" + itemString;
            var emailtoAddressList = "Hari@atachisystems.com";
            var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
            aUrl1 = aUrl1 + "flag=" + "post";
            aUrl1 = aUrl1 + "&body=" + emailBody;
            aUrl1 = aUrl1 + "&subject=" + emailsubject;
            aUrl1 = aUrl1 + "&toAddresList=" + emailtoAddressList;
            aUrl1 = aUrl1 + "&fromAddress=" + "ngimes@atachisystems.com";
            console.log("passing params as data::" + aUrl1);
            $.ajax({
                url: aUrl1,
                method: 'POST',
                success: function(myTxt) {
                    console.log(myTxt);
                    if (myTxt == "Email Sent") {
                        //alert("Email Sent success");
                    }
                },
                error: function(jqXHR, textStatus, errorThrown) {
                    if (jqXHR.responseText == undefined) {
                        console.log('undefined value from server');
                    } else {
                        console.log(jqXHR.responseText);
                    }
                }
            })
        }
        var removeItemButton = new sap.ui.commons.Button({
            press: removeItemsToList,
        });
        removeItemButton.addStyleClass("tallButton");
        removeItemButton.setIcon("images/left_one.jpg");
        var removeAllItemButton = new sap.ui.commons.Button({
            press: removeItemsToListAll,
        });
        removeAllItemButton.addStyleClass("tallButton");
        removeAllItemButton.setIcon("images/left_all.jpg");

        function removeItemsToListAll() {
            processRemoveItems(selectedListBox.getItems());
        }

        function removeItemsToList() {
                processRemoveItems(selectedListBox.getSelectedItems());
                console.log('removeItemsToList:', 'fnStarted')
            }
        function processRemoveItems(items) {
                var allItemArray = [];
                var itemStringParam = "";
                var allItems = selectedListBox.getItems();
                console.log('allItems:', allItems);
                console.log('Items:', items);
                console.log('allItemslength:', allItems.length);
                console.log('Itemslength:', items.length);
                var itemSelectFlag = false;
                for (var index = 0; index < allItems.length; index++) {
                    allItemArray[allItemArray.length] = allItems[index].getText();
                }
                for (index = 0; index < items.length; index++) {
                    removeIndex = allItemArray.indexOf(items[index].getText());
                    smsTagvaluesinsert(items[index].getText(), "1.0", "2.0", "3.0", "Delete")
                    if (removeIndex > -1) {
                        itemSelectFlag = true;
                        allItemArray.splice(removeIndex, 1);
                        if (TagValue1Label.getText() == items[index].getText()) {
                            TagValue1.setText('');
                            TagValue1Label.setText('')
                            TagValue1LLLabelValue.setText('');
                            TagValue1ULLabelValue.setText('');
                        } else if (TagValue2Label.getText() == items[index].getText()) {
                            TagValue2.setText('');
                            TagValue2Label.setText('')
                            TagValue2LLLabelValue.setText('');
                            TagValue2ULLabelValue.setText('');
                        } else if (TagValue3Label.getText() == items[index].getText()) {
                            TagValue3.setText('');
                            TagValue3Label.setText('');
                            TagValue3LLLabelValue.setText('');
                            TagValue3ULLabelValue.setText('');
                        } else {
                            TagValue4.setText('');
                            TagValue4Label.setText('');
                            TagValue4LLLabelValue.setText('');
                            TagValue4ULLabelValue.setText('');
                        }
                        availableListBox.addItem(new sap.ui.core.ListItem({
                            text: items[index].getText()
                        }));
                        selectedListBox.removeItem(items[index]);
                    }
                }
                console.log("allItemArray=", allItemArray);
                for (index = 0; index < allItemArray.length; index++) {
                    if (allItemArray[index] != null && allItemArray[index] != "") itemStringParam = itemStringParam + allItemArray[index] + ";";
                }
            }
        function loadTagName() {
            availableListBox.removeAllItems();
            var viewData = {};
            viewData.EntityName = "KepwarePLCTagSubscription";
            console.log('username:', sessionUserId);
            viewData.Condition = [{
                ColumnName: "UserName",
                Value: sessionUserId
            }]
            viewData.Projection = {
                AttributeTagName: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
                    if (data != null && data.length > 0) {
                        availableListBox.removeAllItems();
                        var TagNameDataString = data[0].AttributeTagName;
                        var TagNameDataArray = TagNameDataString.split(";");
                        for (index = 0; index < TagNameDataArray.length; index++) {
                            if (TagNameDataArray[index] != null && TagNameDataArray[index] != "") {
                                availableListBox.addItem(new sap.ui.core.ListItem({
                                    text: TagNameDataArray[index]
                                }));
                            }
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                },
            });
        }
        var availableItemsTV = new sap.ui.commons.TextView({
            text: "Available Tags Items",
            design: sap.ui.commons.TextViewDesign.H4
        });
        var selectedItemsTV = new sap.ui.commons.TextView({
            text: "Selected Tags Items",
            design: sap.ui.commons.TextViewDesign.H4
        });
        var emptyMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        availableListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        availableListBoxMLC.setRowSpan(4);
        availableListBoxMLC.addContent(availableListBox);
        selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(4);
        selectedListBoxMLC.addContent(selectedListBox);
        listBoxLayout.createRow(availableItemsTV, emptyMLC, selectedItemsTV);
        listBoxLayout.createRow(availableListBoxMLC, addItemsButton, selectedListBoxMLC);
        listBoxLayout.createRow(addAllItemsButton);
        listBoxLayout.createRow(removeItemButton);
        listBoxLayout.createRow(removeAllItemButton);
        itemResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        itemResponseMLC.setColSpan(3);
        itemResponseMLC.addContent(itemResponse);
        listBoxLayout.createRow(itemResponseMLC);
        TagLimitLayout.createRow(TagValue1LLLabel, TagValue1LLLabelValue);
        TagLimitLayout.createRow(TagValue1ULLabel, TagValue1ULLabelValue);
        TagLimitLayout2.createRow(TagValue2LLLabel, TagValue2LLLabelValue);
        TagLimitLayout2.createRow(TagValue2ULLabel, TagValue2ULLabelValue);
        TagLimitLayout3.createRow(TagValue3LLLabel, TagValue3LLLabelValue);
        TagLimitLayout3.createRow(TagValue3ULLabel, TagValue3ULLabelValue);
        TagLimitLayout4.createRow(TagValue4LLLabel, TagValue4LLLabelValue);
        TagLimitLayout4.createRow(TagValue4ULLabel, TagValue4ULLabelValue);
        configEditLayout.createRow(listBoxLayout, nonStandardLayout);
        configEditLayout.createRow("", "");
        configEditLayout.createRow("", DryingFBPTextView);
        configEditLayout.createRow("", "");
        configEditLayout.createRow(TagValue1Label, TagValue2Label);
        configEditLayout.createRow(TagLimitLayout, TagLimitLayout2);
        configEditLayout.createRow(TagValue1, TagValue2);
        configEditLayout.createRow(TagValue3Label, TagValue4Label);
        configEditLayout.createRow(TagLimitLayout3, TagLimitLayout4);
        configEditLayout.createRow(TagValue3, TagValue4);
       
        Currentviewname = shopfloorKeyGlobal;
        var myFBPVar = setInterval(function() {
            var Sel = iTabStrip.getSelectedIndex()
            console.log('SelectedIndex:', Sel)
            console.log('SelectedTeabText:', iTabStrip.getTabs()[Sel].getText())
            if (shopfloorKeyGlobal == "FBP Tag Data" && parseInt(Sel) == 0) {
                var SelectedItems = selectedListBox.getItems();
                console.log('autotrigger:', SelectedItems);
                if (SelectedItems.length > 0) processItems(selectedListBox.getItems(), "AUTO")
            }
            if (selectedListBox != "" || selectedListBox != null) {
                console.log("Ok", SelectedItems);
                var selectedItems = selectedListBox.getItems();
                for (i = 0; i < selectedItems; i++) {
                    var ItemName = selectedItems[i];
                    console.log("ItemName" + ItemName)
                }
            } else myStopFunction();
        }, 60000);
        function myStopFunction() {
                clearInterval(myFBPVar);
            }
        iTabStrip.attachClose(function(oEvent) {
            var oTabStrip = oEvent.oSource;
            console.log('TabClose:', 'sss')
            oTabStrip.closeTab(oEvent.getParameter("index"));
        });
       
        return configEditLayout;
    }
});