var ANALYTICS_SELECTED_LISTBOX = null;
sap.ui
		.jsview(
				"com.atachi.base.analytics.ListBoxComponent",
				{

					getControllerName : function() {
						return "com.atachi.base.analytics.ListBoxComponent";
					},

					createContent : function(oController) {
						
						var existItems = [];
						var attributeType = "";
						
						
						ANALYTICS_AVAIL_LISTBOX = new sap.ui.commons.ListBox();
						
						
						ANALYTICS_SELECTED_LISTBOX = new sap.ui.commons.ListBox();
						
						ANALYTICS_AVAIL_LISTBOX.setWidth("160px");
						ANALYTICS_AVAIL_LISTBOX.setHeight("100px");
						ANALYTICS_AVAIL_LISTBOX.scrollToIndex(1);
						ANALYTICS_AVAIL_LISTBOX.setAllowMultiSelect(true);

						ANALYTICS_SELECTED_LISTBOX.setWidth("160px");
						ANALYTICS_SELECTED_LISTBOX.setHeight("100px");
						ANALYTICS_SELECTED_LISTBOX.scrollToIndex(1);
						ANALYTICS_SELECTED_LISTBOX.setAllowMultiSelect(true);
						ANALYTICS_AVAIL_LISTBOX.removeAllItems();
						ANALYTICS_SELECTED_LISTBOX.removeAllItems();

						itemResponse = new sap.ui.commons.TextView({

							design : sap.ui.commons.TextViewDesign.H5
						});

								

						var listBoxLayout = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '430px',
									columns : 3,
									widths : [ '180px', '65px', '180px' ]
								});

						
						var addItemsButton = new sap.ui.commons.Button({
							text: ">",
							height:'25px',
							press : addItemsToList,
						});
						addItemsButton.addStyleClass("tallButton");
						//addItemsButton.setIcon("images/right_one.jpg");
						
						var addAllItemsButton = new sap.ui.commons.Button({
							text: ">>",
							height:'25px',
							press : addItemsToListAll,
						});
						
						addAllItemsButton.addStyleClass("tallButton");
						//addAllItemsButton.setIcon("images/right_all.jpg");
						
						function addItemsToListAll() {						
							processItems(ANALYTICS_AVAIL_LISTBOX.getItems());
						}
						
						function addItemsToList() {						
							processItems(ANALYTICS_AVAIL_LISTBOX.getSelectedItems());
						}
						
						function processItems(items) {
							var itemString = "";
							
							for (var index = 0; index < items.length; index++) {
								if (items[index].getText() != "")
									itemString = itemString
											+ items[index].getText() + ";";
								
																
								ANALYTICS_SELECTED_LISTBOX
								.addItem(new sap.ui.core.ListItem(
										{
											text : items[index]
													.getText()
										}));
								ANALYTICS_AVAIL_LISTBOX
								.removeItem(items[index]);
								
							}

							var data = {};
						}

						var removeItemButton = new sap.ui.commons.Button({
							text: "<",
							press : removeItemsToList,
							height:'25px'
						});
						
						removeItemButton.addStyleClass("tallButton");
						//removeItemButton.setIcon("images/left_one.jpg");
						
						var removeAllItemButton = new sap.ui.commons.Button({
							press : removeItemsToListAll,
							text: "<<",
							height:'25px',
						});
						
						removeAllItemButton.addStyleClass("tallButton");
						//removeAllItemButton.setIcon("images/left_all.jpg");

						function removeItemsToListAll() {
							processRemoveItems(ANALYTICS_SELECTED_LISTBOX.getItems());
						}
						
						function removeItemsToList() {
							processRemoveItems(ANALYTICS_SELECTED_LISTBOX
									.getSelectedItems());
						}
						
						function processRemoveItems(items) {
														
							for (var index = 0; index < items.length; index++) {
								ANALYTICS_AVAIL_LISTBOX
										.addItem(new sap.ui.core.ListItem(
												{
													text : items[index]
															.getText()
												}));
								ANALYTICS_SELECTED_LISTBOX
										.removeItem(items[index]);
							}
											
							
						}

						var availableItemsTV = new sap.ui.commons.TextView({
							text : "Available Items",
							design : sap.ui.commons.TextViewDesign.H4
						});
						var selectedItemsTV = new sap.ui.commons.TextView({
							text : "Selected Items",
							design : sap.ui.commons.TextViewDesign.H4
						});
						var emptyMLC = new sap.ui.commons.layout.MatrixLayoutCell();

						ANALYTICS_AVAIL_LISTBOXMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						ANALYTICS_AVAIL_LISTBOXMLC.setRowSpan(4);
						ANALYTICS_AVAIL_LISTBOXMLC.addContent(ANALYTICS_AVAIL_LISTBOX);

						selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						selectedListBoxMLC.setRowSpan(4);
						selectedListBoxMLC.addContent(ANALYTICS_SELECTED_LISTBOX);
						
						listBoxLayout.createRow(availableItemsTV, emptyMLC,
								selectedItemsTV);
						listBoxLayout.createRow(ANALYTICS_AVAIL_LISTBOXMLC,
								addItemsButton, selectedListBoxMLC);

						listBoxLayout.createRow(addAllItemsButton);
						listBoxLayout.createRow(removeItemButton);
						listBoxLayout.createRow(removeAllItemButton);
				
																		
						return listBoxLayout;

					}
				});