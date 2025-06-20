# TP-Angular-AalaouiIsmail

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.4.


## Product List And Display

There are 5 products in the code. However, because one of the products have a quantity of 0, it is not displayed


![image](https://github.com/user-attachments/assets/bba26603-f2a6-4a9e-81a4-348561ffda32)


## Displaying The Product's Details Example

The product is displayed correctly and it can be either closed or switched with the display of another product


![image](https://github.com/user-attachments/assets/943893ee-69b4-4556-8979-a1dfba90d8da)


## Notes :

there are a few branches and tags :

- dev : has the tags v0.0.1 (the code from the class which was faulty) and the tag v0.1,which was a slight improvement but didn't have the service and the required tools
- prod : the final code of the project and it's ready to deploy. it has the tag v1.0
- main : has the main code and the updated readme.md file that details this project

# Updates :

### - v1.2 : the app is working using a local api server. to run the test, use the command ``` node index.js ``` in a terminal within the path /api-server folder then run the command ``` ng serve ``` in another terminal within the main folder to run the test and see the results for yourself.

also,the products ID has been changed into a string this time to match the TP. as for the new results,here they are (same logic and interfaces though) :

- Basic display :


![image](https://github.com/user-attachments/assets/2da1e57e-3d6e-4ba0-9c83-b77eb72bd913)


- New product details info :


![image](https://github.com/user-attachments/assets/f86233bf-f991-480b-a0b1-211adbad1b4d)

### - v1.2.7 : added the routes,the signin form and the filter per category + fixed some issues to make it work properly

New displays :

- Home page :


![image](https://github.com/user-attachments/assets/66a26f5e-e947-48a5-9615-8a9cb595cfe9)


- Product Details Page :


![image](https://github.com/user-attachments/assets/deff4dec-2873-4cbd-b646-7262af4851f9)


- Catalog Page :


![image](https://github.com/user-attachments/assets/889d03f7-9f07-4e95-9e28-3fac2b283b25)


- Sign in Page (with working example) :


![image](https://github.com/user-attachments/assets/bbd19130-0703-4f16-b92b-d416cf2fae72)


- Result of the successful login :


![image](https://github.com/user-attachments/assets/5d7c181f-7dae-4d80-b420-1092569065ce)


### - v1.2.8 : Added the Internationalisation & Localisation for the project (EN-FR)

to display the app in either english or french, run this command on the terminal first ``` node server.js ``` then click on the link displayed with the port for the language of your choice

here are a few example for the new french display :

- Home Page :


![image](https://github.com/user-attachments/assets/e94de9aa-f640-4f33-9b1d-9598b233878d)


- Product Details :


![image](https://github.com/user-attachments/assets/357b4be5-2a8f-490d-89f7-db7b408f378b)


- Catalog Page : 


![image](https://github.com/user-attachments/assets/ce69c73e-c05b-47bb-a2c5-2c3d0d794a62)


- Sign in Page :


![image](https://github.com/user-attachments/assets/b82b41d8-bd8f-4ce9-9217-7603dead97a8)


- Result of the successful login :


![image](https://github.com/user-attachments/assets/17bd4a78-3042-4950-9f32-365136b275bc)


### - v1.2.8.9 : many features were added to this app and updated and they will be listed below + updated internationalization (will be shown in the screens below)

- Contact Us Page : if a user wants to contact the admin about anything,the infos are there


![image](https://github.com/user-attachments/assets/12db3208-9015-4fc3-80e8-9a081a29f7e6)


- Register Page : the default role of any registered user will be '' client ''. once you register,you're automatically logged in and can start shopping and accessing the client features 


![image](https://github.com/user-attachments/assets/23833afb-3143-479e-8ddf-3176092a1197)


- Signin Page : instead of relying on a hardcoded user example,it checks the json file that contains all users and validates the login and logout. once signed in,along with the welcoming message and the time of the login,the cart will now be visible along with a counter  


![image](https://github.com/user-attachments/assets/92500346-56e6-4c4b-97bd-87105e316b35)


![image](https://github.com/user-attachments/assets/0d5ce98b-52ac-44db-af87-d3d319157a25)


- Cart Page : when adding products to the cart,the counter on top is updated. once you access the cart page,you can add/reduce the amount of items you want to buy. when confirming the checkout,if your amount exceeds the quantity in the stock,you won't be able to purchase. once things are in order,the purchase is validated and the quantity of the products is updated in the json file of the products.


choosing 9 items (6 laptops, 1 smart tv, 1 iphone and 1 tablet) and seeing the changes :


![image](https://github.com/user-attachments/assets/6215ae0b-08d9-42cb-9df8-6e6bb40b4f62)


(80% zoom on mozilla)
![image](https://github.com/user-attachments/assets/09b373a2-9956-4a9d-becb-b0ddf74ab03e)


![image](https://github.com/user-attachments/assets/df1cfb6c-baf6-4b8c-8f01-6015cad95e81)


'' minus '' or '' remove '' click result :


![image](https://github.com/user-attachments/assets/5492a65c-f37a-46d8-9b4e-7da10e0679bd)


the checkout result (in both scenarios) :


exceeded quantity limit :
![image](https://github.com/user-attachments/assets/18d6c0bb-9c2e-400d-a523-d703f381c8f4)


successful purchase :
![image](https://github.com/user-attachments/assets/eca8982f-23e9-43f3-847d-1bb4ed7eb071)


updated results on catalog and home pages :


![image](https://github.com/user-attachments/assets/98fe0dd3-01cb-461b-97eb-0480c79f9f29)


![image](https://github.com/user-attachments/assets/f7a17b83-0761-4288-9b4a-806334136e85)


- Profil Page : in this page,there are 3 roles (client,gerant and admin). for the client,he can only access the profile informations, the order tracking and the purchase history. the gerant has the access permissions of the client + the stock management and the special offers. the admin has the access permissions of the gerant + the user management. each part will be explained with examples

1) My Infos : can check all personal informations


![image](https://github.com/user-attachments/assets/0d7c5d99-d0e7-4f81-b201-4b81e29edf2b)


2) Order Tracking (unfinished. will be available in v1.2.9) : the order will be delivered in 4 days. during the first 2 days,it is in the status of '' processing ''. in the 3rd day,it is in the status of  '' sent ''. in the 4th day,it is in the status of '' delivered ''.


![image](https://github.com/user-attachments/assets/d4530a8d-52f0-47dd-9b8f-af2b0117271a)


3) Purchase History (unfinished. will be available in v1.2.9) : it will display the list of all the user's purchases made before  


![image](https://github.com/user-attachments/assets/4cf6a56b-43f9-4acf-bafa-9dbf3fb6beea)


4) Stock Management : the gerant and admin can manage (crud) everything related to the products in the stock. an alert first appears when any item has a quantity equals or below 5 and it mentions those items. once it is incremented,the alert is gone. you can also choose to only display the items related to the alert by checking on the option. for the search per product,it relies on the product title,the id and category (so that nothing is missed just in case). when creating a new product,you can't use the same id as another product. once created,the new product will be visible in the catalog and home pages + the filter by category is updated


![image](https://github.com/user-attachments/assets/df89f914-ea0e-4baf-8f23-d05d375097c9)


editing the quantity of the purchased items :
![image](https://github.com/user-attachments/assets/8bac48a6-7b83-4f57-a5c0-c4d0e0d614c7)


![image](https://github.com/user-attachments/assets/b0401f0e-0423-4f3b-aeef-fcaec629e3aa)


![image](https://github.com/user-attachments/assets/047945da-8575-4a13-8b51-2c452f5b158c)


showing only products with quantity <= 5 (90% zoom on mozilla) :
![image](https://github.com/user-attachments/assets/42f0b7f5-024a-4173-b826-831a19e71eed)


searching products :
![image](https://github.com/user-attachments/assets/d5018ef2-205d-45fa-aa27-da417ddec442)


creating a new product then showing its visibility in the app :
![image](https://github.com/user-attachments/assets/878ec70b-be3a-4f97-b877-d4bab1149e75)


![image](https://github.com/user-attachments/assets/2e90dd8d-a4ea-47f8-be71-7c2eea4e6866)


![image](https://github.com/user-attachments/assets/c4e04784-eaf6-4c94-be12-00a77700a9c4)


![image](https://github.com/user-attachments/assets/a7191263-bde9-41ec-89f6-a03c188bde79)


before deleting the product,you get an alert to confirm or cancel. also,you can't delete products that are out of stock :
![image](https://github.com/user-attachments/assets/7219f86b-1207-40b4-8f35-9d103607fa72)


5) Special Offers (unfinished. will be available in v1.2.9) : the gerant and admin can create custom promotions for a limited time for a product with a certain percentage. the prototype will show the example and the offer can easily be deleted. all offers are saved in the json file 


![image](https://github.com/user-attachments/assets/ac53d4bd-62b9-4c73-95d9-fb5508907404)


6) Users Management : the admin will manage the cruds of all users. all users are saved in the json file with a unique id. also,the current user (any admin logged in) can't delete himself while logged in. for the search,it relies on the first name,last name and username. to delete,you need to confirm it first.


![image](https://github.com/user-attachments/assets/a8403bf1-78d0-4dce-8433-f9f3a61e1e1d)


![image](https://github.com/user-attachments/assets/243cbf88-8e9f-4df5-b5de-a724ed1f4e1a)


![image](https://github.com/user-attachments/assets/e9c0cc2d-fac5-4799-b39f-61b711a05d51)


the search using the letter '' u '' in common between users :
![image](https://github.com/user-attachments/assets/5e3a8dda-025e-491b-a2fc-3934319c6c3d)


easy editing while displaying the password by clicking on the image icon :
![image](https://github.com/user-attachments/assets/d7ae0af1-cf7d-4240-90bc-14aa10162698)


![image](https://github.com/user-attachments/assets/5b80508b-7039-4f8e-8be1-0edc1b29f16d)


the deletion :
![image](https://github.com/user-attachments/assets/9bf8098f-07de-4902-a87d-697c941e2e92)
