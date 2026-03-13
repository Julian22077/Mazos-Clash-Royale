import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, Image, SafeAreaView, TouchableOpacity, ScrollView } from "react-native";

const CARD_POOL = [
"hog-rider","musketeer","fireball","cannon","ice-spirit","skeletons","the-log","ice-golem",
"goblin-barrel","princess","knight","inferno-tower","rocket","goblin-gang",
"pekka","battle-ram","bandit","royal-ghost","electro-wizard","poison",
"lava-hound","balloon","minions","mega-minion","tombstone",
"x-bow","tesla","archers","golem","night-witch","baby-dragon",
"miner","wall-breakers","magic-archer","sparky","mini-pekka",
"graveyard","freeze","ice-wizard","dark-prince","bats"
];

const decksData = [
{id:"1",name:"Hog Cycle 2.6",usage:18.2,avgElixir:2.6,cards:["hog-rider","musketeer","fireball","cannon","ice-spirit","skeletons","the-log","ice-golem"]},
{id:"2",name:"Log Bait",usage:17.4,avgElixir:3.3,cards:["goblin-barrel","princess","knight","inferno-tower","rocket","goblin-gang","the-log","ice-spirit"]},
{id:"3",name:"P.E.K.K.A Bridge Spam",usage:16.8,avgElixir:3.9,cards:["pekka","battle-ram","bandit","royal-ghost","electro-wizard","poison","zap","magic-archer"]},
{id:"4",name:"LavaLoon",usage:15.2,avgElixir:4.2,cards:["lava-hound","balloon","minions","mega-minion","tombstone","fireball","zap","barbarians"]},
{id:"5",name:"X-Bow Cycle",usage:14.8,avgElixir:3.0,cards:["x-bow","tesla","archers","fireball","skeletons","ice-spirit","the-log","knight"]},
{id:"6",name:"Royal Giant Cycle",usage:14.3,avgElixir:3.1,cards:["royal-giant","fisherman","mother-witch","hunter","fireball","the-log","skeletons","ice-spirit"]},
{id:"7",name:"Golem Beatdown",usage:13.9,avgElixir:4.3,cards:["golem","night-witch","baby-dragon","lumberjack","tornado","lightning","barbarian-barrel","mega-minion"]},
{id:"8",name:"Miner Control",usage:13.5,avgElixir:3.1,cards:["miner","wall-breakers","magic-archer","bomb-tower","poison","the-log","bats","spear-goblins"]},
{id:"9",name:"Electro Giant",usage:13.2,avgElixir:3.9,cards:["electro-giant","cannon","tornado","lightning","golden-knight","phoenix","barbarian-barrel","bomber"]},
{id:"10",name:"Three Musketeers",usage:12.9,avgElixir:4.0,cards:["three-musketeers","battle-ram","elixir-collector","bandit","heal-spirit","barbarian-barrel","ice-golem","minion-horde"]},
{id:"11",name:"Mega Knight Bait",usage:12.3,avgElixir:3.6,cards:["mega-knight","goblin-barrel","wall-breakers","princess","bats","zap","inferno-dragon","spear-goblins"]},
{id:"12",name:"Ram Rider Control",usage:11.9,avgElixir:3.7,cards:["ram-rider","bandit","electro-wizard","magic-archer","poison","barbarian-barrel","royal-ghost","snowball"]},
{id:"13",name:"Graveyard Freeze",usage:11.5,avgElixir:3.8,cards:["graveyard","freeze","baby-dragon","tombstone","knight","poison","barbarian-barrel","ice-wizard"]},
{id:"14",name:"Balloon Cycle",usage:11.1,avgElixir:2.9,cards:["balloon","ice-golem","musketeer","bomb-tower","snowball","ice-spirit","skeletons","fireball"]},
{id:"15",name:"Royal Hogs AQ",usage:10.8,avgElixir:3.2,cards:["royal-hogs","archer-queen","cannon","earthquake","the-log","skeletons","ice-spirit","fire-spirit"]},
{id:"16",name:"Goblin Giant Sparky",usage:10.3,avgElixir:4.1,cards:["goblin-giant","sparky","mini-pekka","zap","rage","bats","dark-prince","fireball"]},
{id:"17",name:"Mortar Miner",usage:9.8,avgElixir:3.0,cards:["mortar","miner","archers","fireball","the-log","knight","bats","spear-goblins"]},
{id:"18",name:"Elite Barbarians Rage",usage:9.3,avgElixir:3.8,cards:["elite-barbarians","rage","heal-spirit","bandit","magic-archer","barbarian-barrel","electro-spirit","battle-ram"]},
{id:"19",name:"Skeleton King Graveyard",usage:8.9,avgElixir:3.6,cards:["skeleton-king","graveyard","baby-dragon","tombstone","poison","barbarian-barrel","ice-wizard","tornado"]},
{id:"20",name:"Hog Earthquake",usage:8.3,avgElixir:2.8,cards:["hog-rider","earthquake","cannon","firecracker","the-log","skeletons","ice-spirit","knight"]}
];

export default function App(){

const [screen,setScreen] = useState("home");
const [selectedCards,setSelectedCards] = useState([]);
const [myDecks,setMyDecks] = useState([]);

const toggleCard=(card)=>{

if(selectedCards.includes(card)){
setSelectedCards(selectedCards.filter(c=>c!==card));
return;
}

if(selectedCards.length < 8){
setSelectedCards([...selectedCards,card]);
}

};

const saveDeck=()=>{

if(selectedCards.length !== 8) return;

const newDeck={
id:Date.now().toString(),
cards:selectedCards
};

setMyDecks([...myDecks,newDeck]);

setSelectedCards([]);
setScreen("home");

};

const sortedDecks = decksData.sort((a,b)=>b.usage-a.usage);

if(screen==="builder"){
return(
<SafeAreaView style={styles.container}>

<Text style={styles.title}>
Constructor ({selectedCards.length}/8)
</Text>

<ScrollView>
<View style={styles.cards}>
{CARD_POOL.map(card=>(
<TouchableOpacity key={card} onPress={()=>toggleCard(card)}>
<Image
source={{uri:`https://cdn.royaleapi.com/static/img/cards/${card}.png`}}
style={[
styles.card,
selectedCards.includes(card) && styles.selected
]}
/>
</TouchableOpacity>
))}
</View>
</ScrollView>

<TouchableOpacity style={styles.button} onPress={saveDeck}>
<Text style={styles.buttonText}>Guardar Mazo</Text>
</TouchableOpacity>

</SafeAreaView>
)
}

return(
<SafeAreaView style={styles.container}>

<Text style={styles.title}>Top Meta Decks</Text>

<FlatList
data={sortedDecks}
renderItem={({item,index})=>(
<View style={styles.deck}>

<Text style={styles.rank}>
#{index+1} • {item.name}
</Text>

<View style={styles.cards}>
{item.cards.map((card,i)=>(
<Image
key={i}
source={{uri:`https://cdn.royaleapi.com/static/img/cards/${card}.png`}}
style={styles.card}
/>
))}
</View>

<View style={styles.stats}>
<Text style={styles.stat}>Uso: {item.usage}%</Text>
<Text style={styles.stat}>Elixir: {item.avgElixir}</Text>
</View>

</View>
)}
keyExtractor={(item)=>item.id}
/>

<Text style={styles.title}>Mis Mazos</Text>

<FlatList
data={myDecks}
renderItem={({item})=>(
<View style={styles.deck}>
<View style={styles.cards}>
{item.cards.map((card,i)=>(
<Image
key={i}
source={{uri:`https://cdn.royaleapi.com/static/img/cards/${card}.png`}}
style={styles.card}
/>
))}
</View>
</View>
)}
keyExtractor={(item)=>item.id}
/>

<TouchableOpacity
style={styles.button}
onPress={()=>setScreen("builder")}
>
<Text style={styles.buttonText}>Crear Mazo</Text>
</TouchableOpacity>

</SafeAreaView>
)
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0f172a",
padding:12
},

title:{
color:"white",
fontSize:24,
fontWeight:"bold",
marginBottom:12
},

deck:{
backgroundColor:"#1e293b",
padding:12,
borderRadius:10,
marginBottom:12
},

rank:{
color:"#facc15",
fontWeight:"bold",
marginBottom:8
},

cards:{
flexDirection:"row",
flexWrap:"wrap"
},

card:{
width:42,
height:52,
marginRight:4,
marginBottom:4
},

selected:{
borderWidth:3,
borderColor:"#22c55e"
},

stats:{
flexDirection:"row",
justifyContent:"space-between",
marginTop:6
},

stat:{
color:"#cbd5f5"
},

button:{
backgroundColor:"#6366f1",
padding:14,
borderRadius:10,
alignItems:"center",
marginTop:10
},

buttonText:{
color:"white",
fontWeight:"bold"
}

});