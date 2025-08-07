Array.prototype.removeValue = function(name, value) {
    var array = $.map(this, function(v, i) {
        return v["ConfigurationAttribute"][name] !== value ? null : v;
    });
    this.length = 0; // clear original array
    this.push.apply(this, array); // push all elements except the one we want
};
sap.ui.jsview("com.atachi.base.shopfloor.SKPharmaTagData", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.SKPharmaTagData";
    },
    createContent: function(oController) {
        console.log('shopfloorobjectKeyGlobal:', shopfloorKeyGlobal);
        console.log('TabSelect:', iTabStrip.getTabs());
        var existItems = [];
        var Currentviewname = null;
        var availableListBox;
        availableListBox = new sap.ui.commons.ListBox();
        var selectedListBox;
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
            columns: 1,
            widths: ['1080px']
        });
        var panallogo = new sap.ui.commons.Panel();
        panallogo.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '200%'
        }));
        var panalpagelogo = new sap.ui.commons.Panel();
        panalpagelogo.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '200%'
        }));
        var panalTagData = new sap.ui.commons.Panel();
        panalTagData.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '200%'
        }));
        var panalTagData1 = new sap.ui.commons.Panel();
        panalTagData1.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '200%'
        }));
        var panalTagData2 = new sap.ui.commons.Panel();
        panalTagData2.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '200%'
        }));
        var panalTagData3 = new sap.ui.commons.Panel();
        panalTagData3.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '200%'
        }));
        var SKPLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
        SKPLayoutcell.setColSpan(4)
        var SKPLayoutpagecell = new sap.ui.commons.layout.MatrixLayoutCell();
        SKPLayoutpagecell.setColSpan(4)
        var SKPLayoutcellData = new sap.ui.commons.layout.MatrixLayoutCell();
        SKPLayoutcellData.setColSpan(4)
        var SKPLayoutcellData1 = new sap.ui.commons.layout.MatrixLayoutCell();
        SKPLayoutcellData1.setColSpan(4)
        var SKPLayoutcellData2 = new sap.ui.commons.layout.MatrixLayoutCell();
        SKPLayoutcellData2.setColSpan(4)
        var SKPLayoutcellData3 = new sap.ui.commons.layout.MatrixLayoutCell();
        SKPLayoutcellData3.setColSpan(4)
        var PanalLogoLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
            columns: 4,
            widths: ['360px', '360px', '100px', '140px']
        })
        var PanalLogopageLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
            columns: 4,
            widths: ['360px', '360px', '100px', '140px']
        })
        SkpimageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var SkpoImg = new sap.ui.commons.Image({});
        SkpoImg.setSrc("images/SKP1.jpg");
        SkpoImg.setHeight("100px")
        SkpimageCell.removeAllContent();
        SkpimageCell.addContent(SkpoImg);
        SkpimageCell1 = new sap.ui.commons.layout.MatrixLayoutCell();
        var SkpoImg1 = new sap.ui.commons.Image({});
        SkpoImg1.setSrc("images/SKP.jpg");
        SkpoImg1.setHeight("100px")
        SkpimageCell1.removeAllContent();
        SkpimageCell1.addContent(SkpoImg1);
        var SKPTextView = new sap.ui.commons.TextView({
            text: "Sri Krishna Pharma",
            wrapping: false,
            textAlign: sap.ui.core.TextAlign.Center,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("skp-text");
        var PanalLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1080px',
            columns: 2,
            widths: ['400px', '375px']
        })
        var PanalTagValueLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1080px',
            columns: 3,
            widths: ['360px', '360px', '360px']
        })
        var PanalTagValueLayout1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1080px',
            columns: 3,
            widths: ['360px', '360px', '360px']
        })
        var PanalTagValueLayout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1080px',
            columns: 3,
            widths: ['360px', '360px', '360px']
        })
        var PanalTagValueLayout3 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1080px',
            columns: 3,
            widths: ['360px', '360px', '360px']
        })
        var nonStandardLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '375px',
            columns: 3,
            widths: ['10px', '150px', '215px']
        });
        var listBoxLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 3,
            widths: ['165px', '65px', '165px']
        });
        var TagLimitLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '200px'
        });
        var TagLimitLayout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '200px'
        });
        var TagLimitLayout3 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '200px'
        });
        var TagLimitLayout4 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '200px'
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
        var DryMixiningTextView = new sap.ui.commons.TextView({
            text: "Dry Mixing ",
            tooltip: "DryMixing",
            wrapping: false,
            width: "380px",
            textAlign: sap.ui.core.TextAlign.Left,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lable-text");
        var WGMTextView = new sap.ui.commons.TextView({
            text: " Wet Granulation and Milling ",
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
            width: "300px",
            height: "150px",
            iconSelected: "images/SKPback.jpg",
        }).addStyleClass("furnaceButton");
        var TagValueTest = new sap.ui.commons.Button({
            width: "300px",
            height: "150px",
            style: sap.ui.commons.ButtonStyle.Emph,
            lite: true
        }).addStyleClass("button-3d");
        var TagValueWGAM = new sap.ui.commons.Button({
            width: "300px",
            height: "150px",
            style: sap.ui.commons.ButtonStyle.Emph,
            lite: true
        }).addStyleClass("button-3d");
        var TagValueWGAMHigh = new sap.ui.commons.Button({
            width: "300px",
            height: "150px",
            style: sap.ui.commons.ButtonStyle.Emph,
            lite: true
        }).addStyleClass("button-3d");
        var ChapperOnButton = new sap.ui.commons.Button({
            width: "300px",
            height: "150px",
            lite: true
        });
        var ChapperOffButton = new sap.ui.commons.Button({
            width: "300px",
            height: "150px",
            lite: true
        });
        var MachineOnButton = new sap.ui.commons.Button({
            width: "160px",
            height: "205px",
            lite: true,
        });
        var TagValue1Label = new sap.ui.commons.Label({
            labelFor: "TagValue1",
        });
        var TagValue2 = new sap.ui.commons.Button({
            width: "300px",
            height: "150px",
        });
        var TagValue2Label = new sap.ui.commons.Label({
            labelFor: "TagValue2",
            //required : true
        });
        var TagValue3 = new sap.ui.commons.Button({
            width: "300px",
            height: "150px"
        });
        var TagValue3Label = new sap.ui.commons.Label({
            labelFor: "TagValue2",
        });
        var TagValue4 = new sap.ui.commons.Button({
            //text : "Testing",
            width: "300px",
            height: "150px"
        });
        var TagValue4Label = new sap.ui.commons.Label({
            labelFor: "TagValue2",
        });
        var TagValue1LLLabel = new sap.ui.commons.Label({
            text: "Lower Limit  :"
        }).addStyleClass("skpLL-text");
        var TagValue1LLLabelValue = new sap.ui.commons.Label({
        }).addStyleClass("skpLL-text");
        var TagValue1ULLabel = new sap.ui.commons.Label({
            text: "Upper Limit :"
        }).addStyleClass("skpLL-text");
        var TagValue1ULLabelValue = new sap.ui.commons.Label({
        }).addStyleClass("skpLL-text");
        var TagValue2LLLabel = new sap.ui.commons.Label({
            text: "Lower Limit  :"
        }).addStyleClass("skpLL-text");
        var TagValue2LLLabelValue = new sap.ui.commons.Label({
        }).addStyleClass("skpLL-text");
        var TagValue2ULLabel = new sap.ui.commons.Label({
            text: "Upper Limit  :"
        }).addStyleClass("skpLL-text");
        var TagValue2ULLabelValue = new sap.ui.commons.Label({
        }).addStyleClass("skpLL-text");
        var TagValue3LLLabel = new sap.ui.commons.Label({
            text: "Lower Limit  :"
        }).addStyleClass("skpLL-text");
        var TagValue3LLLabelValue = new sap.ui.commons.Label({
        }).addStyleClass("skpLL-text");
        var TagValue3ULLabel = new sap.ui.commons.Label({
            text: "Upper Limit  :"
        }).addStyleClass("skpLL-text");
        var TagValue3ULLabelValue = new sap.ui.commons.Label({
        }).addStyleClass("skpLL-text");
        var TagValue4LLLabel = new sap.ui.commons.Label({
            text: "Lower Limit  :"
        }).addStyleClass("skpLL-text");
        var TagValue4LLLabelValue = new sap.ui.commons.Label({
        }).addStyleClass("skpLL-text");
        var TagValue4ULLabel = new sap.ui.commons.Label({
            text: "Upper Limit  :"
        }).addStyleClass("skpLL-text");
        var TagValue4ULLabelValue = new sap.ui.commons.Label({
        }).addStyleClass("skpLL-text");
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
                            TagValue1Label.setText(itemString);
                            TagValue1Label.setDesign(sap.ui.commons.LabelDesign.Bold);
                            panalTagData.setTitle(new sap.ui.core.Title({
                                text: itemString,
                                icon: "images/SKPPanallogo1.jpg",
                            }));
                            if (data[0].TagValue < parseFloat(TagValue1LLLabelValue.getText()) || data[0].TagValue > parseFloat(TagValue1ULLabelValue.getText())) {
                                
                                TagValue1.addStyleClass("furnaceButton");
                                if (data[0].TagValue < parseFloat(300)) {
                                    console.log("data[0].TagValue" + data[0].TagValue)
                                    TagValueTest.setIcon("images/SKP-RPM-40.png");
                                } else if (data[0].TagValue > 300) {
                                    var Tagvalue = data[0].TagValue;
                                    console.log("Tagvalue" + Tagvalue);
                                    console.log("itemString" + itemString);
                                    TagValueTest.setIcon("images/SKP-RPM-80.png");
                                    sendEmail(itemString, Tagvalue)
                                } else {
                                    TagValueTest.setText("00")
                                }
                            } else {
                                TagValue1.addStyleClass("furnaceButton");
                                if (data[0].TagValue < parseFloat(300)) {
                                    console.log("data[0].TagValue" + data[0].TagValue)
                                    TagValueTest.setIcon("images/SKP-RPM-40.png");
                                } else if (data[0].TagValue > 300) {
                                    var Tagvalue = data[0].TagValue;
                                    console.log("Tagvalue" + Tagvalue);
                                    console.log("itemString" + itemString);
                                    TagValueTest.setIcon("images/SKP-RPM-80.png");
                                    sendEmail(itemString, Tagvalue)
                                } else {
                                    TagValueTest.setText("00")
                                }
                            }
                        } else if (TagValue2Label.getText() == null || TagValue2Label.getText() == "" || TagValue2Label.getText() == itemString) {
                            TagValue2.setText(data[0].TagValue);
                            TagValue2Label.setText(itemString)
                            TagValue2Label.setDesign(sap.ui.commons.LabelDesign.Bold);
                            panalTagData1.setTitle(new sap.ui.core.Title({
                                text: itemString,
                                icon: "images/SKPPanallogo1.jpg",
                            }));
                            if (data[0].TagValue < parseFloat(TagValue2LLLabelValue.getText()) || data[0].TagValue > parseFloat(TagValue2ULLabelValue.getText())) {
                                
                                TagValue2.addStyleClass("furnaceButton");
                                if (data[0].TagValue < parseFloat(40)) {
                                    console.log("data[0].TagValue" + data[0].TagValue)
                                    TagValueWGAM.setIcon("images/SKP-RPM-40.png")
                                    ChapperOnButton.setIcon("images/SKP_Chopper-off.png");
                                } else if (data[0].TagValue > 40) {
                                    var Tagvalue = data[0].TagValue;
                                    console.log("Tagvalue" + Tagvalue);
                                    console.log("itemString" + itemString);
                                    TagValueWGAM.setIcon("images/SKP-RPM-80.png")
                                    ChapperOnButton.setIcon("images/SKP_Chopper-off.png");
                                    sendEmail(itemString, Tagvalue)
                                } else {
                                    TagValueWGAM.setText("00")
                                }
                            } else {
                                TagValue2.addStyleClass("furnaceButton");
                                if (data[0].TagValue < parseFloat(40)) {
                                    console.log("data[0].TagValue" + data[0].TagValue)
                                    TagValueWGAM.setIcon("images/SKP-RPM-40.png")
                                    ChapperOnButton.setIcon("images/SKP_Chopper-off.png");
                                } else if (data[0].TagValue > 40) {
                                    var Tagvalue = data[0].TagValue;
                                    console.log("Tagvalue" + Tagvalue);
                                    console.log("itemString" + itemString);
                                    TagValueWGAM.setIcon("images/SKP-RPM-80.png")
                                    ChapperOnButton.setIcon("images/SKP_Chopper-off.png");
                                    sendEmail(itemString, Tagvalue)
                                } else {
                                    TagValueWGAM.setText("00")
                                }
                            }
                        } else if (TagValue3Label.getText() == null || TagValue3Label.getText() == "" || TagValue3Label.getText() == itemString) {
                            TagValue3.setText(data[0].TagValue);
                            TagValue3Label.setText(itemString);
                            TagValue3Label.setDesign(sap.ui.commons.LabelDesign.Bold);
                            panalTagData2.setTitle(new sap.ui.core.Title({
                                text: itemString,
                                icon: "images/SKPPanallogo1.jpg",
                            }));
                            if (data[0].TagValue < parseFloat(TagValue3LLLabelValue.getText()) || data[0].TagValue > parseFloat(TagValue3ULLabelValue.getText())) {
                                
                                TagValue3.addStyleClass("furnaceButton");
                                if (data[0].TagValue > 80 && data[0].TagValue < 1350) {
                                    TagValueWGAMHigh.setIcon("images/SKP-RPM-80.png");
                                    ChapperOffButton.setIcon("images/SKP-Chopper-on.png");
                                } else if (data[0].TagValue > 1350) {
                                    var Tagvalue = data[0].TagValue;
                                    console.log("Tagvalue" + Tagvalue);
                                    console.log("itemString" + itemString);
                                    TagValueWGAMHigh.setIcon("images/SKP-RPM-1350.png");
                                    ChapperOffButton.setIcon("images/SKP-Chopper-on.png");
                                    sendEmail(itemString, Tagvalue)
                                } else {
                                    TagValueWGAMHigh.setText("00")
                                }
                            } else {
                                TagValue3.addStyleClass("furnaceButton");
                                if (data[0].TagValue > 80 && data[0].TagValue < 1350) {
                                    console.log("data[0].TagValue" + data[0].TagValue);
                                    TagValueWGAMHigh.setIcon("images/SKP-RPM-80.png");
                                    ChapperOffButton.setIcon("images/SKP-Chopper-on.png");
                                } else if (data[0].TagValue > 1350) {
                                    var Tagvalue = data[0].TagValue;
                                    console.log("Tagvalue" + Tagvalue);
                                    console.log("itemString" + itemString);
                                    TagValueWGAMHigh.setIcon("images/SKP-RPM-1350.png")
                                    ChapperOffButton.setIcon("images/SKP-Chopper-on.png");
                                    sendEmail(itemString, Tagvalue)
                                } else {
                                    TagValueWGAMHigh.setText("00")
                                }
                            }
                        } else {
                            TagValue4.setText(data[0].TagValue);
                            TagValue4Label.setText(itemString);
                            TagValue4Label.setDesign(sap.ui.commons.LabelDesign.Bold);
                            panalTagData3.setTitle(new sap.ui.core.Title({
                                text: itemString,
                                icon: "images/SKPPanallogo1.jpg",
                            }));
                            if (data[0].TagValue < parseFloat(TagValue4LLLabelValue.getText()) || data[0].TagValue > parseFloat(TagValue4ULLabelValue.getText())) {
                                TagValue4.addStyleClass("furnaceButton");
                                TagValue4.addStyleClass("furnaceButtonMax");
                            } else {
                                TagValue4.removeStyleClass("furnaceButtonMax");
                                TagValue4.addStyleClass("furnaceButton");
                            }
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

        function sendEmail(itemString, Tagvalue) {
            console.log("in sendEmail()......");
            var emailBody = "Dear Sir," + '%0A';
            emailBody = emailBody + '%0A' + "Tag value crossed Limits ::" + Tagvalue;
            emailBody = emailBody + '%0A' + '%0A' + "Thanks & Regards,";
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
        var availableItemsTV = new sap.ui.commons.TextView({
            text: "Available Tags Items",
            design: sap.ui.commons.TextViewDesign.H4
        });
        var selectedItemsTV = new sap.ui.commons.TextView({
            text: "Selected Tags Items",
            design: sap.ui.commons.TextViewDesign.H4
        });
        var emptyMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var MachineOnOff = new sap.ui.commons.TextView({
            text: "Machine ON/OFF",
            design: sap.ui.commons.TextViewDesign.H1
        });
        var MachineOnOffCheck = new sap.ui.commons.CheckBox({
            text: 'MachineON/OFF',
            Width: '20px',
            checked: false,
            change: function() {
                if (MachineOnOffCheck.getChecked()) {
                    MachineOnButton.setIcon("images/SKP_Machine-on.png");
                    machineStart()
                } else {
                    MachineOnButton.setIcon("images/SKP_Machine-off.png");
                    machineStop()
                }
            }
        }).addStyleClass("Check-text");

        function machineStart() {
            console.log("MachineStart:::")
            Currentviewname = shopfloorKeyGlobal;
            var myHSMGVar = setInterval(function() {
                var Sel = iTabStrip.getSelectedIndex()
                console.log('SelectedIndex:', Sel)
                console.log('SelectedTeabText:', iTabStrip.getTabs()[Sel].getText())
                if (shopfloorKeyGlobal == "HSMG Tag Data" && parseInt(Sel) == 0 && MachineOnOffCheck.getChecked()) {
                    var SelectedItems = selectedListBox.getItems();
                    console.log('autotrigger:', SelectedItems);
                    if (SelectedItems.length > 0) processItems(selectedListBox.getItems(), "AUTO")
                } else myStopFunction();
            }, 60000);
            function myStopFunction() {
                    clearInterval(myHSMGVar);
                }
            iTabStrip.attachClose(function(oEvent) {
                var oTabStrip = oEvent.oSource;
                console.log('TabClose:', 'sss')
                oTabStrip.closeTab(oEvent.getParameter("index"));
            });
        }

        function machineStop() {
                console.log("MachineStop:::")
                   
            }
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
        nonStandardLayout.createRow("", "", "")
        nonStandardLayout.createRow("", MachineOnOffCheck, MachineOnButton)
        itemResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        itemResponseMLC1.setColSpan(3);
        itemResponseMLC1.addContent(itemResponse);
        nonStandardLayout.createRow(itemResponseMLC1);
        TagLimitLayout.createRow(TagValue1LLLabel, TagValue1LLLabelValue);
        TagLimitLayout.createRow(TagValue1ULLabel, TagValue1ULLabelValue);
        TagLimitLayout2.createRow(TagValue2LLLabel, TagValue2LLLabelValue);
        TagLimitLayout2.createRow(TagValue2ULLabel, TagValue2ULLabelValue);
        TagLimitLayout3.createRow(TagValue3LLLabel, TagValue3LLLabelValue);
        TagLimitLayout3.createRow(TagValue3ULLabel, TagValue3ULLabelValue);
        TagLimitLayout4.createRow(TagValue4LLLabel, TagValue4LLLabelValue);
        TagLimitLayout4.createRow(TagValue4ULLabel, TagValue4ULLabelValue);
        PanalLogoLayout.createRow(SkpimageCell, SKPTextView, "", SkpimageCell1)
        panallogo.addContent(PanalLogoLayout);
        PanalLayout.createRow(listBoxLayout, nonStandardLayout)
        panallogo.addContent(PanalLayout);
        
        panalTagData.addContent(TagLimitLayout)
        PanalTagValueLayout.createRow(TagValue1, TagValueTest)
        panalTagData.addContent(PanalTagValueLayout);
        panalTagData1.addContent(TagLimitLayout2)
        PanalTagValueLayout1.createRow(TagValue2, TagValueWGAM, ChapperOnButton)
        panalTagData1.addContent(PanalTagValueLayout1);
        panalTagData2.addContent(TagLimitLayout3)
        PanalTagValueLayout2.createRow(TagValue3, TagValueWGAMHigh, ChapperOffButton)
        panalTagData2.addContent(PanalTagValueLayout2);
        panalTagData3.addContent(TagLimitLayout4)
        PanalTagValueLayout3.createRow("", TagValue4, "")
        panalTagData3.addContent(PanalTagValueLayout3);
        SKPLayoutcell.addContent(panallogo)
        SKPLayoutcellData.addContent(panalTagData)
        SKPLayoutcellData1.addContent(panalTagData1)
        SKPLayoutcellData2.addContent(panalTagData2)
        SKPLayoutcellData3.addContent(panalTagData3)
        var oTabStrip1 = new sap.ui.commons.TabStrip();
        oTabStrip1.setWidth("1080px");
        oTabStrip1.attachClose(function(oEvent) {
            var oTabStrip = oEvent.oSource;
            oTabStrip.closeTab(oEvent.getParameter("index"));
        });
        var oLayout1 = new sap.ui.commons.layout.MatrixLayout({
            columns: 1,
            width: "100%"
        });
        oLayout1.setWidths(['250px']);
        oLayout1.createRow(SKPLayoutcell);
        oTabStrip1.createTab("Tags Configuration", oLayout1);
        oTab2 = new sap.ui.commons.Tab();
        oTab2.setTooltip("");
        oTab2.setTitle(new sap.ui.core.Title({
            text: "Tag Data Values",
            icon: "images/SKP1.jpg"
        }));
        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
            columns: 2,
            width: "100%"
        });
        oLayout2.setWidths(['360px', '450px']);
        oLayout2.createRow("", DryMixiningTextView);
        oLayout2.createRow(SKPLayoutcellData);
        oLayout2.createRow("", WGMTextView);
        oLayout2.createRow(SKPLayoutcellData1);
        oLayout2.createRow(SKPLayoutcellData2);
        oLayout2.createRow(SKPLayoutcellData3);
        oTab2.addContent(oLayout2);
        oTabStrip1.addTab(oTab2);
        configEditLayout.createRow(oTabStrip1);
        return configEditLayout;
    }
});